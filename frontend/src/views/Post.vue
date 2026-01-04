<template>
  <div style="padding:20px">
    <h2>Posts</h2>

    <input v-model="text" placeholder="Write a post..." />
    <button @click="createPost">Post</button>

    <hr />

    <div v-for="post in posts" :key="post._id" style="margin-bottom:20px">
      <p>
        <b>{{ post.user.username }}</b>: {{ post.text }}
      </p>

      <button @click="likePost(post._id)">
        ❤️ {{ post.likes.length }}
      </button>

      <div style="margin-top:10px">
        <input
          v-model="commentText[post._id]"
          placeholder="Add a comment"
        />
        <button @click="addComment(post._id)">
          Comment
        </button>
      </div>

      <ul>
        <li v-for="comment in post.comments" :key="comment._id">
          <b>{{ comment.user.username }}:</b> {{ comment.text }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      text: "",
      posts: [],
      commentText: {}
    };
  },
  mounted() {
    const token = localStorage.getItem("token");
    if (!token) this.$router.push("/");
    this.fetchPosts();
  },
  methods: {
    async fetchPosts() {
      const res = await api.get("/posts");
      this.posts = res.data;
    },
    async createPost() {
      const token = localStorage.getItem("token");

      await api.post(
        "/posts",
        { text: this.text },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      this.text = "";
      this.fetchPosts();
    },
    async likePost(id) {
      const token = localStorage.getItem("token");

      await api.put(
        `/posts/like/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      this.fetchPosts();
    },
    async addComment(id) {
      const token = localStorage.getItem("token");

      await api.post(
        `/posts/comment/${id}`,
        { text: this.commentText[id] },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      this.commentText[id] = "";
      this.fetchPosts();
    }
  }
};
</script>
