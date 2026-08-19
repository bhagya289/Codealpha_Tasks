from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login, logout, authenticate, update_session_auth_hash
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.contrib.auth import get_user_model
from django.urls import reverse
from django.core.mail import send_mail
from .forms import RegisterForm, LoginForm, PasswordResetRequestForm, SetNewPasswordForm

User = get_user_model()

def register_view(request):
    if request.user.is_authenticated:
        return redirect('core:feed')

    if request.method == 'POST':
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = form.save(commit=False)
            user.set_password(form.cleaned_data['password'])
            user.save()
            token = user.generate_verification_token()
            
            verify_url = request.build_absolute_uri(reverse('accounts:verify_email', kwargs={'token': token}))
            send_mail(
                subject='Welcome to ConnectSphere - Verify Your Email',
                message=f'Hi {user.username},\n\nPlease click the link below to verify your email address:\n{verify_url}\n\nThank you!',
                from_email=None,
                recipient_list=[user.email],
                fail_silently=True
            )

            messages.success(request, 'Account created successfully! Please log in.')
            return redirect('accounts:login')
    else:
        form = RegisterForm()

    return render(request, 'accounts/register.html', {'form': form})

def login_view(request):
    if request.user.is_authenticated:
        return redirect('core:feed')

    if request.method == 'POST':
        form = LoginForm(request, data=request.POST)
        if form.is_valid():
            user = form.get_user()
            login(request, user)
            remember_me = form.cleaned_data.get('remember_me')
            if remember_me:
                request.session.set_expiry(1209600)  # 2 weeks
            else:
                request.session.set_expiry(0)  # Browser close

            messages.success(request, f'Welcome back, @{user.username}!')
            next_url = request.GET.get('next')
            return redirect(next_url if next_url else 'core:feed')
        else:
            messages.error(request, 'Invalid username or password.')
    else:
        form = LoginForm()

    return render(request, 'accounts/login.html', {'form': form})

@login_required
def logout_view(request):
    logout(request)
    messages.info(request, 'You have been logged out.')
    return redirect('accounts:login')

def verify_email_view(request, token):
    user = get_object_or_404(User, verification_token=token)
    user.is_email_verified = True
    user.verification_token = None
    user.save()
    messages.success(request, 'Your email has been verified! You can now log in.')
    return redirect('accounts:login')

def password_reset_request_view(request):
    if request.method == 'POST':
        form = PasswordResetRequestForm(request.POST)
        if form.is_valid():
            email = form.cleaned_data['email']
            user = User.objects.filter(email__iexact=email).first()
            if user:
                token = user.generate_reset_token()
                reset_url = request.build_absolute_uri(reverse('accounts:password_reset_confirm', kwargs={'token': token}))
                send_mail(
                    subject='ConnectSphere - Password Reset Request',
                    message=f'Hi {user.username},\n\nClick the link below to reset your password:\n{reset_url}\n\nIf you did not request this, please ignore this email.',
                    from_email=None,
                    recipient_list=[user.email],
                    fail_silently=True
                )
            messages.info(request, 'If an account exists with that email, a password reset link has been sent.')
            return redirect('accounts:login')
    else:
        form = PasswordResetRequestForm()

    return render(request, 'accounts/password_reset.html', {'form': form})

def password_reset_confirm_view(request, token):
    user = get_object_or_404(User, reset_token=token)
    if request.method == 'POST':
        form = SetNewPasswordForm(request.POST)
        if form.is_valid():
            user.set_password(form.cleaned_data['password'])
            user.reset_token = None
            user.save()
            messages.success(request, 'Your password has been reset successfully. Please log in.')
            return redirect('accounts:login')
    else:
        form = SetNewPasswordForm()

    return render(request, 'accounts/password_reset_confirm.html', {'form': form, 'token': token})

@login_required
def change_password_view(request):
    if request.method == 'POST':
        form = SetNewPasswordForm(request.POST)
        if form.is_valid():
            request.user.set_password(form.cleaned_data['password'])
            request.user.save()
            update_session_auth_hash(request, request.user)
            messages.success(request, 'Your password was successfully updated!')
            return redirect('profiles:profile_detail', username=request.user.username)
    else:
        form = SetNewPasswordForm()

    return render(request, 'accounts/change_password.html', {'form': form})
