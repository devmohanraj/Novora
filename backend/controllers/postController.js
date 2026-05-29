const Post = require('../models/Post');
const Comment = require('../models/Comment');

/**
 * @desc    Get all blog posts (with optional search and tag filters)
 * @route   GET /api/posts
 * @access  Public
 */
const getPosts = async (req, res, next) => {
  try {
    const { search, tag } = req.query;
    let query = {};

    // 1. Tag filtering
    if (tag) {
      // Matches tag case-insensitively or exactly as sent
      query.tags = { $in: [new RegExp('^' + tag + '$', 'i')] };
    }

    // 2. Text keyword searching (title, content, tags)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    // 3. Retrieve posts sorted by newest first, populating author names/emails
    const posts = await Post.find(query)
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single blog post by ID
 * @route   GET /api/posts/:id
 * @access  Public
 */
const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name email');

    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new blog post
 * @route   POST /api/posts
 * @access  Private
 */
const createPost = async (req, res, next) => {
  const { title, content, image, tags } = req.body;

  try {
    // Basic validation
    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Please provide a title and content body' });
    }

    // Create the post referencing req.user.id
    const post = await Post.create({
      title,
      content,
      image: image || '', // Can be empty, frontend displays default modern covers
      tags: tags || [],
      author: req.user.id,
    });

    const populatedPost = await post.populate('author', 'name email');

    res.status(201).json({
      success: true,
      data: populatedPost,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a blog post
 * @route   PUT /api/posts/:id
 * @access  Private
 */
const updatePost = async (req, res, next) => {
  try {
    let post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    // Ensure logged-in user is the author of this post
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: `User ${req.user.id} is not authorized to edit this post`,
      });
    }

    // Update post fields
    const { title, content, image, tags } = req.body;
    
    post.title = title || post.title;
    post.content = content || post.content;
    post.image = image !== undefined ? image : post.image;
    post.tags = tags || post.tags;

    await post.save();
    const populatedPost = await post.populate('author', 'name email');

    res.status(200).json({
      success: true,
      data: populatedPost,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a blog post
 * @route   DELETE /api/posts/:id
 * @access  Private
 */
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    // Ensure logged-in user is the author of this post
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: `User ${req.user.id} is not authorized to delete this post`,
      });
    }

    // Cascade delete: Remove all comments associated with this post
    await Comment.deleteMany({ post: post._id });

    // Remove the post
    await Post.deleteOne({ _id: post._id });

    res.status(200).json({
      success: true,
      message: 'Blog post and associated comments successfully deleted',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
