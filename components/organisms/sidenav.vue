
<template>
    <div>
        <!-- Always shown from md up, also before JavaScript runs; on phones the Menu button toggles it. -->
        <nav
            class="md:min-h-screen bg-white text-2xl text-gray-800 w-full md:w-64 py-8 md:py-4 pl-14 flex-col shrink-0 justify-between"
            :class="showNav ? 'flex' : 'hidden md:flex'"
        >
            <div>
                <SiteLogo
class="pt-8 text-gray-500 text-left text-2xl font-black mb-4 ml-4 pb-8"
                    style="font-family: Arial;" />

                <ul @click="$emit('navItemClicked')">
                    <li v-for="item in navItems" :key="item.to" class="mb-4">
                        <NavLink :to="item.to" :match-prefix="item.matchPrefix">{{ item.label }}</NavLink>
                    </li>
                </ul>
            </div>
            <footer>
                <div class="mb-6">
                    <SocialMediaIcons />
                </div>
                <span class="text-[9px] mt-3">Itamar Gilboa © All Rights Reserved</span>
            </footer>
        </nav>
        <div class="md:hidden w-full md:flex-1 px-4 py-8 md:py-4">
            <button
                type="button"
                aria-label="Menu"
                class="text-gray-400 hover:text-gray-900 focus:outline-hidden"
                @click="$emit('navItemClicked')"
            >
                <UiIcon name="bars" />
                <div v-if="!showNav"  class="text-lg">Menu</div>
            </button>
        </div>
    </div>
</template>
<script>
export default {
    props: {
        showNav: Boolean
    },
    emits: ['navItemClicked'],
    data() {
        return {
            navItems: [
                { to: '/news', label: 'News' },
                { to: '/projects', label: 'Projects', matchPrefix: true },
                { to: '/biography', label: 'Biography' },
                { to: '/contact', label: 'Contact' }
            ]
        }
    }
}
</script>
