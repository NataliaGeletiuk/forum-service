import Post from '../models/post.model.js';

class PostRepository {

    async createPost(postData) {
        return Post.create(postData);
        // тоже самое, но если нужно внести какие-то изменения
        //const post = new Post(postData);
        //можно вснести какие-то изменения по ходу создания
        //return post.save();
    }

    async findPostById(id) {
        return Post.findById(id);
    }

}

export default new PostRepository();