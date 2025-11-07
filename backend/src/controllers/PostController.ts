import { Request, Response } from 'express';
import Post from '../models/Post';

export const PostController = {
  async index(req: Request, res: Response) {
    try {
      const posts = await Post.find().sort({ createdAt: -1 });
      return res.json(posts);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  async show(req: Request, res: Response) {
    try {
      const post = await Post.findById(req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      return res.json(post);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  async store(req: Request, res: Response) {
    try {
      const { title, content } = req.body;
      const post = await Post.create({ title, content });
      return res.status(201).json(post);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const { title, content } = req.body;
      const post = await Post.findByIdAndUpdate(
        req.params.id,
        { title, content },
        { new: true }
      );
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      return res.json(post);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  async destroy(req: Request, res: Response) {
    try {
      const post = await Post.findByIdAndDelete(req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },
};