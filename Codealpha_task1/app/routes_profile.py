import os
from flask import Blueprint, render_template, redirect, url_for, request, flash, current_app
from flask_login import login_required, current_user
from werkzeug.utils import secure_filename
from app import db
from app.models import Order
from app.forms import ProfileForm, ChangePasswordForm, ProfilePicForm
from app.utils import save_upload

profile_bp = Blueprint("profile", __name__)


@profile_bp.route("/profile", methods=["GET", "POST"])
@login_required
def profile():
    profile_form = ProfileForm(obj=current_user)
    password_form = ChangePasswordForm()
    pic_form = ProfilePicForm()

    if profile_form.submit.data and profile_form.validate_on_submit():
        current_user.name = profile_form.name.data
        current_user.phone = profile_form.phone.data
        current_user.address = profile_form.address.data
        current_user.city = profile_form.city.data
        current_user.state = profile_form.state.data
        current_user.pincode = profile_form.pincode.data
        db.session.commit()
        flash("Profile updated successfully.", "success")
        return redirect(url_for("profile.profile"))

    if pic_form.submit.data and pic_form.validate_on_submit():
        filename = save_upload(
            pic_form.photo.data,
            current_app.config["PROFILE_PIC_FOLDER"],
            prefix=f"user_{current_user.id}",
        )
        if filename:
            current_user.profile_pic = filename
            db.session.commit()
            flash("Profile picture updated.", "success")
        else:
            flash("Invalid image file.", "danger")
        return redirect(url_for("profile.profile"))

    return render_template(
        "profile/profile.html",
        profile_form=profile_form,
        password_form=password_form,
        pic_form=pic_form,
    )


@profile_bp.route("/profile/password", methods=["POST"])
@login_required
def change_password():
    form = ChangePasswordForm()
    if form.validate_on_submit():
        if not current_user.check_password(form.current_password.data):
            flash("Current password is incorrect.", "danger")
            return redirect(url_for("profile.profile"))
        current_user.set_password(form.new_password.data)
        db.session.commit()
        flash("Password changed successfully.", "success")
    else:
        for field, errors in form.errors.items():
            for err in errors:
                flash(f"{field}: {err}", "danger")
    return redirect(url_for("profile.profile"))


@profile_bp.route("/profile/orders")
@login_required
def order_history():
    orders = Order.query.filter_by(user_id=current_user.id).order_by(
        Order.created_at.desc()).all()
    return render_template("profile/order_history.html", orders=orders)
