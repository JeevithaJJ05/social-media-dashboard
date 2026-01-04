<template>
  <div style="padding: 20px">
    <h2>Login</h2>

    <input
      v-model="email"
      type="email"
      placeholder="Email"
      style="display:block; margin-bottom:10px; padding:5px"
    />

    <input
      v-model="password"
      type="password"
      placeholder="Password"
      style="display:block; margin-bottom:10px; padding:5px"
    />

    <button @click="login" style="padding:5px 15px">
      Login
    </button>

    <p v-if="error" style="color:red; margin-top:10px">
      {{ error }}
    </p>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  name: "Login",
  data() {
    return {
      email: "",
      password: "",
      error: ""
    };
  },
  methods: {
    async login() {
      this.error = "";

      try {
        const res = await api.post("/auth/login", {
          email: this.email,
          password: this.password
        });

        // Save JWT token
        localStorage.setItem("token", res.data.token);

        // Redirect to dashboard
        this.$router.push("/dashboard");
      } catch (err) {
        this.error =
          err.response?.data?.message || "Login failed";
      }
    }
  }
};
</script>
