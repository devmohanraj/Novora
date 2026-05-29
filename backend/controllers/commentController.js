const Comment = require('../models/Comment');
const Post = require('../models/Post');

/**
 * @desc    Get all comments for a specific blog post
 * @route   GET /api/posts/:postId/comments
 * @access  Public
 */
const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 }); // Newest comments first

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add a comment to a specific blog post
 * @route   POST /api/posts/:postId/comments
 * @access  Private
 */
const addComment = async (req, res, next) => {
  const { text } = req.body;
  const postId = req.params.postId;

  try {
    if (!text) {
      return res.status(400).json({ success: false, message: 'Comment text is required' });
    }

    // 1. Verify post exists
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    // 2. Create the comment
    const comment = await Comment.create({
      text,
      user: req.user.id,
      post: postId,
    });

    // 3. Populate user details to return in response
    const populatedComment = await comment.populate('user', 'name email');

    res.status(201).json({
      success: true,
      data: populatedComment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a comment
 * @route   DELETE /api/comments/:id
 * @access  Private
 */
const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' });
    }

    // Fetch the post to allow the post author to delete comments on their post
    const post = await Post.findById(comment.post);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Parent blog post not found' });
    }

    // Permission check: Comment owner OR Post author
    const isCommentOwner = comment.user.toString() === req.user.id;
    const isPostAuthor = post.author.toString() === req.user.id;

    if (!isCommentOwner && !isPostAuthor) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this comment',
      });
    }

    // Delete the comment
    await Comment.deleteOne({ _id: comment._id });

    res.status(200).json({
      success: true,
      message: 'Comment successfully deleted',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getComments,
  addComment,
  deleteComment,
};
