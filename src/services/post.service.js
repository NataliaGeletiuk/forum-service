import postRepository from "../repositories/post.repository.js";
class PostService{

    async createPost(author, data){
        const tags =[... new Set (data.tags)];
        return await postRepository.createPost({...data, author, tags});
    }

    async getPostById(id){
        const post = await postRepository.findPostById(id);
        if(!post){
            throw new Error(`Post with ${id} not found`);
        }
        return post;
    }


    async deletePost(id){
        //TODO delete post by id
        throw new Error("Not implemented");
    }

    async addLike(id){
        //TODO handle servise like addition
        throw new Error("Not implemented");
    }

    async getPostsByAuthor(author){
        //TODO get posts by author
        throw new Error("Not implemented");
    }

    async getComment (id, commenter, content){
        //TODO add commet to post bu id

        throw new Error("Not implemented");
    }

    async getPostByTags (tagsString) {
        //TODO
        throw new Error("Not implemented");
    }

    async getPostByPeriod(dateFrom, dateTo){
        //TODO
        throw new Error("Not implemented");
    }

    async updatePost(id,data){
        //TODO
        throw new Error("Not implemented");
    }
}

export default new PostService();