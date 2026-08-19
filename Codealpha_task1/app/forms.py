from flask_wtf import FlaskForm
from flask_wtf.file import FileField, FileAllowed, FileRequired
from wtforms import (
    StringField, PasswordField, SubmitField, TextAreaField,
    IntegerField, FloatField, SelectField, BooleanField, HiddenField
)
from wtforms.validators import (
    DataRequired, Email, EqualTo, Length, Optional, NumberRange
)


class RegistrationForm(FlaskForm):
    name = StringField("Full Name", validators=[DataRequired(), Length(min=2, max=80)])
    email = StringField("Email", validators=[DataRequired(), Email()])
    password = PasswordField("Password", validators=[DataRequired(), Length(min=6)])
    confirm_password = PasswordField(
        "Confirm Password", validators=[DataRequired(), EqualTo("password")]
    )
    submit = SubmitField("Sign Up")


class LoginForm(FlaskForm):
    email = StringField("Email", validators=[DataRequired(), Email()])
    password = PasswordField("Password", validators=[DataRequired()])
    remember = BooleanField("Remember Me")
    submit = SubmitField("Login")


class ProfileForm(FlaskForm):
    name = StringField("Full Name", validators=[DataRequired(), Length(min=2, max=80)])
    phone = StringField("Phone", validators=[Optional(), Length(max=20)])
    address = TextAreaField("Address", validators=[Optional()])
    city = StringField("City", validators=[Optional(), Length(max=80)])
    state = StringField("State", validators=[Optional(), Length(max=80)])
    pincode = StringField("Pincode", validators=[Optional(), Length(max=20)])
    submit = SubmitField("Update Profile")


class ChangePasswordForm(FlaskForm):
    current_password = PasswordField("Current Password", validators=[DataRequired()])
    new_password = PasswordField("New Password", validators=[DataRequired(), Length(min=6)])
    confirm_password = PasswordField(
        "Confirm New Password", validators=[DataRequired(), EqualTo("new_password")]
    )
    submit = SubmitField("Change Password")


class ProfilePicForm(FlaskForm):
    photo = FileField("Profile Picture", validators=[
        FileRequired(),
        FileAllowed(["jpg", "jpeg", "png", "gif", "webp"], "Images only!")
    ])
    submit = SubmitField("Upload")


class ReviewForm(FlaskForm):
    rating = SelectField("Rating", choices=[(5, "5 - Excellent"), (4, "4 - Good"),
                                              (3, "3 - Average"), (2, "2 - Poor"),
                                              (1, "1 - Terrible")],
                          coerce=int, validators=[DataRequired()])
    comment = TextAreaField("Your Review", validators=[Optional(), Length(max=1000)])
    submit = SubmitField("Submit Review")


class ProductForm(FlaskForm):
    name = StringField("Product Name", validators=[DataRequired(), Length(max=150)])
    description = TextAreaField("Description", validators=[DataRequired()])
    price = FloatField("Price (Rs.)", validators=[DataRequired(), NumberRange(min=0)])
    discount_price = FloatField("Discount Price (Rs.)", validators=[Optional(), NumberRange(min=0)])
    category_id = SelectField("Category", coerce=int, validators=[DataRequired()])
    brand = StringField("Brand", validators=[DataRequired(), Length(max=80)])
    stock = IntegerField("Stock Quantity", validators=[DataRequired(), NumberRange(min=0)])
    main_image = StringField("Main Image URL", validators=[Optional()])
    is_featured = BooleanField("Featured")
    is_bestseller = BooleanField("Best Seller")
    is_new_arrival = BooleanField("New Arrival")
    is_trending = BooleanField("Trending")
    submit = SubmitField("Save Product")


class CategoryForm(FlaskForm):
    name = StringField("Category Name", validators=[DataRequired(), Length(max=80)])
    description = TextAreaField("Description", validators=[Optional()])
    icon = StringField("Font Awesome Icon (e.g. fa-laptop)", validators=[Optional()])
    image = StringField("Image URL", validators=[Optional()])
    submit = SubmitField("Save Category")


class CheckoutForm(FlaskForm):
    shipping_address = TextAreaField("Shipping Address", validators=[DataRequired()])
    billing_address = TextAreaField("Billing Address", validators=[DataRequired()])
    payment_method = SelectField(
        "Payment Method",
        choices=[("COD", "Cash on Delivery"), ("Card", "Credit Card"), ("UPI", "UPI")],
        default="COD",
    )
    coupon_code = StringField("Coupon Code", validators=[Optional()])
    submit = SubmitField("Place Order")


class CouponForm(FlaskForm):
    code = StringField("Coupon Code", validators=[DataRequired(), Length(max=50)])
    discount_percent = FloatField("Discount %", validators=[DataRequired(), NumberRange(min=0, max=100)])
    max_discount = FloatField("Max Discount (Rs.)", validators=[Optional(), NumberRange(min=0)])
    submit = SubmitField("Save Coupon")
