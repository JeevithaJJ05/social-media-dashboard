<template>
  <div style="padding: 20px">
    <h2>Dashboard</h2>
    <p>You are logged in 🎉</p>

    <button @click="$router.push('/posts')" style="margin-right:10px">
      Go to Posts
    </button>

    <button @click="logout">
      Logout
    </button>
  </div>
</template>

<script>
export default {
  mounted() {
    const token = localStorage.getItem("token");
    if (!token) {
      this.$router.push("/");
    }
  },
  methods: {
    logout() {
      localStorage.removeItem("token");
      this.$router.push("/");
    }
  }
};
</script>
