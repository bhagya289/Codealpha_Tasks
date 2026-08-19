from django.test import TestCase
from django.contrib.auth import get_user_model

User = get_user_model()

class AccountsTestCase(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='password123',
            full_name='Test User'
        )

    def test_user_creation_and_profile_signal(self):
        self.assertEqual(self.user.username, 'testuser')
        self.assertIsNotNone(self.user.profile)
        self.assertEqual(self.user.profile.user, self.user)

    def test_verification_token_generation(self):
        token = self.user.generate_verification_token()
        self.assertIsNotNone(token)
        self.assertEqual(self.user.verification_token, token)
