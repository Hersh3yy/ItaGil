<template>
    <section class="content-between flex flex-col">
        <form v-if="!mailSent" @submit.prevent="submitContactForm">
            <input v-model="contactFormName" type="text" class="form-input" placeholder="Name" required >
            <input v-model="contactFormEmail" type="email" class="form-input" placeholder="Email address" required >
            <input v-model="contactFormSubject" type="text" class="form-input" placeholder="Subject" required >
            <textarea v-model="contactFormMessage" class="form-input" rows="5" placeholder="Message" required />
            <button
                type="submit"
                class="text-white bg-black font-medium rounded-xs text-sm px-5 py-2.5 text-center mr-2 mb-2 ">
                Submit
            </button>
            <button type="button" class="btn-primary mb-5" @click="$emit('contactFormModalToggle')">
                Close
            </button>
        </form>
        <div v-else class="flex flex-col items-center pb-12 px-3 mx-4">
            <h2 class="pt-4 mb-8">Thank you for your mail!</h2>
            <h3>I will get back to you as soon as we can.</h3>
            <br>
            <button class="btn-primary mb-5" @click="mailSent = false">
                Close
            </button>
        </div>
    </section>
</template>
<script setup>
import { ref } from 'vue'

defineEmits(['contactFormModalToggle'])
const contactFormName = ref("")
const contactFormEmail = ref("")
const contactFormMessage = ref("")
const contactFormSubject = ref("")
const mailSent = ref(false)
async function submitContactForm() {
    const mailMessage = {
        site: "itamargilboa.com",
        message: contactFormMessage.value,
        contactPerson: contactFormName.value,
        contactEmail: contactFormEmail.value,
        subject: contactFormSubject.value
    }

    await $fetch('/api/send-email', {
        method: 'POST',
        body: {
            mailMessage
        }
    })
        .then(res => console.log(res))
        .then(() => {
            contactFormEmail.value = ""
            contactFormMessage.value = ""
            contactFormName.value = ""
            mailSent.value = true
        })
        .catch(error => console.log(error))
}
</script>
<style>
@reference "~/assets/main.css";

.form-input {
    @apply block w-full px-3 py-1.5 text-base mb-6 transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-black focus:outline-hidden font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-gray-300 rounded
}
</style>