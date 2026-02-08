<script lang="ts">
    import { enhance } from '$app/forms';
    import type { Stall, Canteen } from '$lib/types';

    let { data, form }: { data: { stalls: Stall[]; canteens: Canteen[] }; form: any } = $props();

    const categories = [
        'อาหารไม่สะอาด',
        'อาหารไม่สด',
        'พบสิ่งแปลกปลอมในอาหาร',
        'รสชาติไม่ได้มาตรฐาน',
        'ราคาไม่เหมาะสม',
        'การบริการ',
        'ความสะอาดของร้าน',
        'อื่นๆ'
    ];
</script>

<svelte:head>
    <title>แจ้งร้องเรียน — Canteen Watch</title>
</svelte:head>

<section>
    <a href="/complaints" class="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-charcoal transition-colors duration-200 mb-8">
        ← กลับไปหน้ารวมการร้องเรียน
    </a>

    <div class="max-w-2xl">
        <div class="mb-8">
            <p class="text-sm text-terracotta uppercase tracking-widest mb-2">New Complaint</p>
            <h1 class="font-display text-3xl md:text-4xl text-charcoal italic">แจ้งร้องเรียนใหม่</h1>
        </div>

        {#if form?.message}
            <div class="bg-red-warm/10 border border-red-warm/30 text-red-warm rounded-xl p-4 mb-6 text-sm">
                {form.message}
            </div>
        {/if}

        <form method="POST" use:enhance>
            <div class="space-y-6">
                <div>
                    <label for="stall_id" class="block text-sm text-charcoal font-medium mb-2">
                        ร้านอาหาร
                    </label>
                    <select
                        id="stall_id"
                        name="stall_id"
                        required
                        class="w-full bg-white border border-sand rounded-xl px-4 py-3 text-charcoal focus:outline-none focus:border-terracotta/50 focus:ring-2 focus:ring-terracotta/10 transition-all duration-200"
                    >
                        <option value="">เลือกร้านอาหาร</option>
                        {#each data.canteens as canteen}
                            <optgroup label={canteen.canteen_name}>
                                {#each data.stalls.filter((s) => s.canteen_id === canteen.canteen_id) as stall}
                                    <option value={stall.stall_id}>{stall.stall_name}</option>
                                {/each}
                            </optgroup>
                        {/each}
                    </select>
                </div>

                <div>
                    <label for="category" class="block text-sm text-charcoal font-medium mb-2">
                        ประเภทปัญหา
                    </label>
                    <select
                        id="category"
                        name="category"
                        required
                        class="w-full bg-white border border-sand rounded-xl px-4 py-3 text-charcoal focus:outline-none focus:border-terracotta/50 focus:ring-2 focus:ring-terracotta/10 transition-all duration-200"
                    >
                        <option value="">เลือกประเภทปัญหา</option>
                        {#each categories as cat}
                            <option value={cat}>{cat}</option>
                        {/each}
                    </select>
                </div>

                <div>
                    <label for="description" class="block text-sm text-charcoal font-medium mb-2">
                        รายละเอียด
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        rows="5"
                        required
                        placeholder="อธิบายรายละเอียดปัญหาที่พบ..."
                        class="w-full bg-white border border-sand rounded-xl px-4 py-3 text-charcoal placeholder:text-warm-gray/50 focus:outline-none focus:border-terracotta/50 focus:ring-2 focus:ring-terracotta/10 transition-all duration-200 resize-none"
                    ></textarea>
                </div>
            </div>

            <div class="flex items-center gap-4 mt-8">
                <button
                    type="submit"
                    class="bg-terracotta text-white px-8 py-3 rounded-xl text-sm font-medium hover:bg-terracotta-light transition-colors duration-200"
                >
                    ส่งการร้องเรียน
                </button>
                <a
                    href="/complaints"
                    class="text-sm text-warm-gray hover:text-charcoal transition-colors duration-200"
                >
                    ยกเลิก
                </a>
            </div>
        </form>
    </div>
</section>
