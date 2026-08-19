from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from profiles.models import Profile
from posts.models import Post, Hashtag
from comments.models import Comment
from reactions.models import Reaction
from followers.models import Follow
from stories.models import Story
from chat.models import Message
from notifications.models import Notification

User = get_user_model()

class Command(BaseCommand):
    help = 'Seeds initial demo users, posts, comments, reactions, stories, and chat messages.'

    def handle(self, *args, **options):
        self.stdout.write(self.style.WARNING('Seeding database with demo data...'))

        # Create Admin
        admin, created = User.objects.get_or_create(
            username='admin_user',
            defaults={
                'email': 'admin@connectsphere.com',
                'full_name': 'Platform Administrator',
                'is_staff': True,
                'is_superuser': True,
                'is_email_verified': True,
            }
        )
        if created:
            admin.set_password('password123')
            admin.save()
            admin.profile.bio = "Official ConnectSphere Administrator & Moderation Team Lead."
            admin.profile.location = "San Francisco, CA"
            admin.profile.skills = "System Architecture, Security, Community Management"
            admin.profile.save()
            self.stdout.write(self.style.SUCCESS('Admin user created: admin_user / password123'))

        # Create Demo Users
        demo_users_data = [
            {
                'username': 'john_doe',
                'full_name': 'John Doe',
                'email': 'john@example.com',
                'bio': 'Full-stack Python & Django developer building modern web platforms.',
                'location': 'New York, USA',
                'skills': 'Python, Django, Bootstrap 5, PostgreSQL',
                'website': 'https://github.com/johndoe'
            },
            {
                'username': 'sarah_connor',
                'full_name': 'Sarah Connor',
                'email': 'sarah@example.com',
                'bio': 'UI/UX Designer passionate about accessible, glassmorphism design systems.',
                'location': 'London, UK',
                'skills': 'UI/UX, Figma, CSS3, JavaScript',
                'website': 'https://dribbble.com/sarahconnor'
            },
            {
                'username': 'alex_dev',
                'full_name': 'Alex River',
                'email': 'alex@example.com',
                'bio': 'AI enthusiast & backend engineer. Building intelligent web apps.',
                'location': 'Toronto, Canada',
                'skills': 'Python, PyTorch, FastAPI, Docker',
                'website': 'https://alexriver.dev'
            },
            {
                'username': 'emily_design',
                'full_name': 'Emily Watson',
                'email': 'emily@example.com',
                'bio': 'Creative director & digital artist. Exploring tech and aesthetics.',
                'location': 'Berlin, Germany',
                'skills': 'Illustration, Branding, Web Design',
                'website': 'https://emilywatson.art'
            }
        ]

        created_users = []
        for udata in demo_users_data:
            u, c = User.objects.get_or_create(
                username=udata['username'],
                defaults={
                    'email': udata['email'],
                    'full_name': udata['full_name'],
                    'is_email_verified': True,
                }
            )
            if c:
                u.set_password('password123')
                u.save()
            u.profile.bio = udata['bio']
            u.profile.location = udata['location']
            u.profile.skills = udata['skills']
            u.profile.website = udata['website']
            u.profile.save()
            created_users.append(u)

        self.stdout.write(self.style.SUCCESS(f'Created {len(created_users)} demo users (Password: password123).'))

        # Create Follow Connections
        all_u = [admin] + created_users
        Follow.objects.get_or_create(follower=created_users[0], following=created_users[1])
        Follow.objects.get_or_create(follower=created_users[0], following=created_users[2])
        Follow.objects.get_or_create(follower=created_users[1], following=created_users[0])
        Follow.objects.get_or_create(follower=created_users[2], following=created_users[0])
        Follow.objects.get_or_create(follower=created_users[3], following=created_users[0])
        Follow.objects.get_or_create(follower=admin, following=created_users[0])

        # Create Posts
        posts_data = [
            {
                'author': created_users[0],
                'content': "🚀 Excited to announce the launch of **ConnectSphere**! Built with #django, #python, and #bootstrap5. Huge thanks to @sarah_connor for the fantastic UI inspiration!",
            },
            {
                'author': created_users[1],
                'content': "Designing smooth micro-animations and dark mode themes today. What is your favorite CSS color palette for #webdev? Let me know below! 👇 #design",
            },
            {
                'author': created_users[2],
                'content': "Exploring multi-reaction models and real-time notifications in #django. Clean ORM querysets make full-stack development a breeze! #tech",
            },
            {
                'author': created_users[3],
                'content': "Morning coffee ☕ + productive coding session. Hoping everyone has a great week building awesome projects! #developer #connectsphere",
            }
        ]

        posts = []
        for pdata in posts_data:
            post, c = Post.objects.get_or_create(
                author=pdata['author'],
                content=pdata['content']
            )
            post.extract_hashtags_and_mentions()
            posts.append(post)

        # Pin first post of john_doe
        posts[0].is_pinned = True
        posts[0].save()

        # Add Reactions
        Reaction.objects.get_or_create(post=posts[0], user=created_users[1], defaults={'reaction_type': Reaction.LOVE})
        Reaction.objects.get_or_create(post=posts[0], user=created_users[2], defaults={'reaction_type': Reaction.LIKE})
        Reaction.objects.get_or_create(post=posts[0], user=created_users[3], defaults={'reaction_type': Reaction.WOW})
        Reaction.objects.get_or_create(post=posts[1], user=created_users[0], defaults={'reaction_type': Reaction.LOVE})
        Reaction.objects.get_or_create(post=posts[2], user=created_users[0], defaults={'reaction_type': Reaction.LIKE})

        # Add Comments & Replies
        c1, _ = Comment.objects.get_or_create(
            post=posts[0],
            author=created_users[1],
            content="Congratulations @john_doe! The UI looks super clean and responsive!"
        )
        c2, _ = Comment.objects.get_or_create(
            post=posts[0],
            author=created_users[0],
            parent=c1,
            content="Thank you @sarah_connor! Couldn't have done it without your design advice!"
        )

        # Add Direct Messages
        Message.objects.get_or_create(
            sender=created_users[1],
            recipient=created_users[0],
            content="Hey John! How is the ConnectSphere backend scaling going?"
        )
        Message.objects.get_or_create(
            sender=created_users[0],
            recipient=created_users[1],
            content="Hey Sarah! It's super fast with SQLite and ready for PostgreSQL deployment!"
        )

        # Add Notifications
        Notification.objects.get_or_create(
            recipient=created_users[0],
            sender=created_users[1],
            notification_type=Notification.TYPE_LIKE,
            post=posts[0],
            message="@sarah_connor reacted ❤️ Love to your post."
        )

        self.stdout.write(self.style.SUCCESS('Successfully seeded database! All demo accounts ready.'))
