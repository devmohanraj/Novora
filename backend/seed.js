const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Post = require('./models/Post');
const Comment = require('./models/Comment');

// Load environment variables
dotenv.config();

const dummyPosts = [
  {
    title: 'The Zen of Clean Code: Writing for Humans',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    tags: ['Technology', 'Design'],
    content: `Programs must be written for people to read, and only incidentally for machines to execute. This famous quote by Harold Abelson gets to the very core of software craftsmanship. Clean code is not just code that works. It is code that is easy to read, easy to modify, and easy to maintain.

When we write clean code, we are being empathetic developers. We are thinking about our future self, or the developer who will inherit our codebase six months from now. Simple details like selecting self-explanatory variable names, keeping functions small and single-purpose, and avoiding deeply nested structures dramatically decrease cognitive load.

Here are a few simple steps to embrace clean code:
1. Choose descriptive and unambiguous names for variables and functions.
2. Follow the Single Responsibility Principle: let each function do one thing extremely well.
3. Keep comments meaningful. Good code is self-documenting; comments should explain 'why' something is done, not 'what' is being done.

By prioritizing human understanding over clever optimizations, we build reliable systems that withstand the test of time.`
  },
  {
    title: 'The Power of White Space: Minimalism in UI/UX Design',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
    tags: ['Design', 'Lifestyle'],
    content: `In design, what you choose to leave out is just as important as what you choose to put in. Modern interface design is increasingly moving away from cluttered, dense views toward elegant minimalism. At the heart of this transition lies white space, or negative space—the empty areas around layout elements.

White space is not 'wasted' space. It is a fundamental layout driver that establishes visual hierarchy, groups related components, and allows elements to breathe. When a screen is packed with text, buttons, and decorative elements, the user experiences cognitive fatigue. By introducing generous margins and paddings, we naturally guide the reader's eye toward critical items, like call-to-actions or featured content headers.

Minimalist design feels premium because it respects the reader's attention span. It strips away the noise, enabling a pure, undistracted reading or interactive experience.`
  },
  {
    title: 'A Guide to Slow Living: Finding Balance in a Fast World',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop',
    tags: ['Lifestyle', 'Wellness'],
    content: `We live in a culture obsessed with speed, efficiency, and constant productivity. From instant messaging to double-speed podcasts, we are continuously pushing our minds to parse information faster. But in this race to do more, we often lose our connection to the present moment.

Slow living is a conscious choice to decelerate. It is not about doing things at a snail's pace, but rather about doing things at the 'right' pace. It is about prioritizing quality over quantity, and presence over performance.

Practicing slow living can be as simple as:
- Preparing your morning tea or coffee mindfully, without looking at your phone.
- Taking a daily twenty-minute walk in nature, observing the details around you.
- Scheduling regular digital detox hours during weekends to connect with family or books.

When we slow down, we create space for reflection, creative insights, and authentic gratitude. We realize that the most beautiful aspects of life cannot be rushed.`
  },
  {
    title: 'Kyoto Chronicles: Wandering Through Hidden Stone Streets',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
    tags: ['Travel', 'Lifestyle'],
    content: `There is a unique stillness in Kyoto that is difficult to find anywhere else in the world. As the former imperial capital of Japan, it is a city where ancient shrines, traditional wooden machiya houses, and weeping willow canals blend seamlessly with contemporary urban life.

Wandering through the historic Higashiyama district at sunrise is a transformative travel experience. The cobblestone streets, usually bustling with visitors, are quiet. The soft morning mist hangs over the wooden rooftops, and the gentle scent of incense drifts from neighborhood altars.

Travel is not about ticking tourist attractions off a list. It is about soaking in the local rhythm. Sipping green matcha tea in a quiet temple garden, watching the river flow, or listening to temple bells at dusk teaches us that travel is a form of active meditation.`
  }
];

const seedDB = async () => {
  try {
    // 1. Establish database connection
    console.log('Connecting to database for seeding...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/novora-blog');
    console.log('Database connected successfully.');

    // 2. Clean existing collections
    console.log('Clearing existing records (Users, Posts, Comments)...');
    await User.deleteMany();
    await Post.deleteMany();
    await Comment.deleteMany();
    console.log('Collections cleared.');

    // 3. Create default Seed Author
    console.log('Creating seed author account...');
    const seedUser = await User.create({
      name: 'Author Alchemist',
      email: 'alchemist@novora.com',
      password: 'password123', // Will be hashed automatically by pre-save hook
    });
    console.log(`Author account created: ${seedUser.email} (Password: password123)`);

    // 4. Create and link Dummy Posts
    console.log('Drafting premium blog posts...');
    const postsToInsert = dummyPosts.map((post) => ({
      ...post,
      author: seedUser._id,
    }));

    await Post.insertMany(postsToInsert);
    console.log(`Successfully seeded ${postsToInsert.length} premium articles!`);

    console.log('Database seeding process completed successfully! 🎉');
    process.exit(0);
  } catch (error) {
    console.error(`Database seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
