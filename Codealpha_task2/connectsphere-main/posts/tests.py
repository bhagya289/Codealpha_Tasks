from django.test import TestCase
from django.contrib.auth import get_user_model
from posts.models import Post, Hashtag

User = get_user_model()

class PostsTestCase(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='authoruser',
            email='author@example.com',
            password='password123'
        )

    def test_post_creation_and_hashtag_extraction(self):
        post = Post.objects.create(
            author=self.user,
            content="Testing #django and #python hashtag extraction in ConnectSphere!"
        )
        post.extract_hashtags_and_mentions()
        self.assertEqual(post.hashtags.count(), 2)
        tag_names = list(post.hashtags.values_list('name', flat=True))
        self.assertIn('django', tag_names)
        self.assertIn('python', tag_names)
