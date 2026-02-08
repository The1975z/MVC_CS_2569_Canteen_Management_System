<script lang="ts">
    import '../app.css';

    let { children } = $props();

    const navLinks = [
        { href: '/', label: 'หน้าแรก' },
        { href: '/complaints', label: 'การร้องเรียน' },
        { href: '/complaints/create', label: 'แจ้งร้องเรียน' },
        { href: '/stalls', label: 'ร้านอาหาร' }
    ];
</script>

<svelte:head>
    <title>ระบบติดตามการร้องเรียนคุณภาพอาหาร</title>
</svelte:head>

<div class="min-h-screen bg-cream">
    <nav class="border-b border-sand bg-cream/80 backdrop-blur-md sticky top-0 z-50">
        <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <a href="/" class="font-display text-2xl text-charcoal tracking-tight italic">
                Canteen Watch
            </a>
            <div class="flex items-center gap-8">
                {#each navLinks as link}
                    <a
                        href={link.href}
                        class="text-sm font-medium text-warm-gray hover:text-charcoal transition-colors duration-200 tracking-wide uppercase"
                    >
                        {link.label}
                    </a>
                {/each}
            </div>
        </div>
    </nav>

    <main class="max-w-6xl mx-auto px-6 py-10">
        {@render children()}
    </main>

    <footer class="border-t border-sand mt-20">
        <div class="max-w-6xl mx-auto px-6 py-8 text-center">
            <p class="text-sm text-warm-gray">
                MVC CS 2569 — ระบบติดตามการร้องเรียนคุณภาพอาหารในโรงอาหาร
            </p>
        </div>
    </footer>
</div>
