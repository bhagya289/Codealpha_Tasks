from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    content = forms.CharField(
        widget=forms.Textarea(attrs={
            'class': 'form-control border-0 bg-transparent text-body',
            'rows': 3,
            'placeholder': "What's on your mind? Use #hashtags and @mentions...",
            'id': 'post-content-input'
        })
    )
    is_draft = forms.BooleanField(required=False, widget=forms.CheckboxInput(attrs={'class': 'form-check-input'}))

    class Meta:
        model = Post
        fields = ['content', 'is_draft']
