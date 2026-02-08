<script lang="ts">
    import { enhance } from '$app/forms';
    import type { Complaint } from '$lib/types';

    let { data, form }: { data: { complaint: Complaint }; form: any } = $props();
</script>

<svelte:head>
    <title>ตอบกลับร้องเรียน #{data.complaint.complaint_id} — Canteen Watch</title>
</svelte:head>

<section>
    <a href="/complaints/{data.complaint.complaint_id}" class="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-charcoal transition-colors duration-200 mb-8">
        ← กลับไปหน้ารายละเอียด
    </a>

    <div class="max-w-2xl">
        <div class="mb-8">
            <p class="text-sm text-terracotta uppercase tracking-widest mb-2">Respond</p>
            <h1 class="font-display text-3xl md:text-4xl text-charcoal italic">ตอบกลับการร้องเรียน</h1>
        </div>

        <div class="bg-sand-light/50 border border-sand rounded-2xl p-6 mb-8">
            <p class="text-xs text-warm-gray uppercase tracking-widest mb-2">การร้องเรียน #{data.complaint.complaint_id}</p>
            <p class="text-charcoal font-medium mb-2">{data.complaint.category}</p>
            <p class="text-warm-gray text-sm leading-relaxed">{data.complaint.description}</p>
            <p class="text-xs text-warm-gray mt-3">{data.complaint.stall_name} · {data.complaint.canteen_name}</p>
        </div>

        {#if form?.message}
            <div class="bg-red-warm/10 border border-red-warm/30 text-red-warm rounded-xl p-4 mb-6 text-sm">
                {form.message}
            </div>
        {/if}

        <form method="POST" use:enhance>
            <div class="mb-6">
                <label for="message" class="block text-sm text-charcoal font-medium mb-2">
                    ข้อความตอบกลับ
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows="6"
                    required
                    placeholder="พิมพ์ข้อความตอบกลับ..."
                    class="w-full bg-white border border-sand rounded-xl px-4 py-3 text-charcoal placeholder:text-warm-gray/50 focus:outline-none focus:border-terracotta/50 focus:ring-2 focus:ring-terracotta/10 transition-all duration-200 resize-none"
                ></textarea>
            </div>

            <div class="flex items-center gap-4">
                <button
                    type="submit"
                    class="bg-terracotta text-white px-8 py-3 rounded-xl text-sm font-medium hover:bg-terracotta-light transition-colors duration-200"
                >
                    ส่งการตอบกลับ
                </button>
                <a
                    href="/complaints/{data.complaint.complaint_id}"
                    class="text-sm text-warm-gray hover:text-charcoal transition-colors duration-200"
                >
                    ยกเลิก
                </a>
            </div>
        </form>
    </div>
</section>
