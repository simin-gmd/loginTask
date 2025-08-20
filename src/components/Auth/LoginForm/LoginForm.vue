<template>
  <v-form
    @submit.prevent="onSubmit"
    class="form"
  >
    <div>
      <Transition>
        <v-alert
          v-if="error"
          closable
          :text="error"
          type="info"
          color="lighterror"
          class="text-darkText rounded-pill text-subtitle-2 py-1 my-2"
        ></v-alert>
      </Transition>
    </div>

    <v-text-field
      v-model="userName"
      v-bind="userNameAttr"
      :error-messages="errors.userName"
      autocomplete="off"
      :error="!!errors.userName"
      label="نام کاربری"
      class="mt-4 mb-8"
      required
      density="comfortable"
      variant="outlined"
      color="primary"
      :disabled="loading"
    ></v-text-field>

    <v-text-field
      v-model="password"
      label="رمزعبور"
      v-bind="passwordAttr"
      name="password"
      :error="!!errors.password"
      :error-messages="errors.password"
      :disabled="loading"
      density="comfortable"
      color="primary"
      :append-inner-icon="showPassword ? 'mdi mdi-eye' : 'mdi mdi-eye-off'"
      :type="showPassword ? 'text' : 'password'"
      @click:append-inner="showPassword = !showPassword"
      variant="outlined"
    >
    </v-text-field>

    <v-btn
      color="primary"
      :loading
      block
      variant="flat"
      size="large"
      :disabled="loading"
      type="submit"
    >
      ورود
    </v-btn>
  </v-form>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useForm } from 'vee-validate';
import * as Yup from 'yup';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth';

const loading = ref(false);
const showPassword = ref(false);
const error = ref<string | null>(null);
const router = useRouter();

//#region form and login
const validationSchema: any = Yup.object().shape({
  password: Yup.string().required('رمز عبور الزامی است'),
  userName: Yup.string().required('نام کاربری الزامی است'),
});

const { defineField, handleSubmit, errors } = useForm({
  initialValues: {
    userName: '',
    password: '',
  },
  validationSchema,
});

const [userName, userNameAttr] = defineField('userName', validationSchema);
const [password, passwordAttr] = defineField('password', validationSchema);

const authStore = useAuthStore();
const onSubmit = handleSubmit(async (values) => {
  console.log(values);
  
  loading.value = true;
  const login = authStore.login(values);

  if (login?.status) {
    return router.push({ name: 'LandingPage' });
  } else {
    error.value = login.error;
  }
  loading.value = false;
});
//#endregion
</script>
