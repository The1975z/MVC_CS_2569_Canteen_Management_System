<script lang="ts">
    import type { Complaint, Response } from '$lib/types';

    let { data }: { data: { complaint: Complaint; responses: Response[] } } = $props();

    const statusColor = (status: string) => {
        if (status === 'รอตรวจสอบ') return 'bg-amber/15 text-amber border border-amber/30';
        return 'bg-sage/15 text-sage border border-sage/30';
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
</script>

<svelte:head>
    <title>ร้องเรียน #{data.complaint.complaint_id} — Canteen Watch</title>
</svelte:head>

<section>
    <a href="/complaints" class="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-charcoal transition-colors duration-200 mb-8">
        ← กลับไปหน้ารวมการร้องเรียน
    </a>

    <div class="bg-white border border-sand rounded-2xl p-8 mb-8">
        <div class="flex items-start justify-between gap-4 mb-6">
            <div>
                <div class="flex items-center gap-3 mb-3">
                    <span class="text-sm font-mono text-warm-gray">#{data.complaint.complaint_id}</span>
                    <span class="text-xs px-3 py-1 rounded-full {statusColor(data.complaint.status)}">
                        {data.complaint.status}
                    </span>
                </div>
                <h1 class="font-display text-3xl text-charcoal italic">รายละเอียดการร้องเรียน</h1>
            </div>
            <a
                href="/complaints/{data.complaint.complaint_id}/respond"
                class="bg-terracotta text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-terracotta-light transition-colors duration-200 shrink-0"
            >
                ตอบกลับ
            </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
                <div>
                    <p class="text-xs text-warm-gray uppercase tracking-widest mb-1">ประเภทปัญหา</p>
                    <p class="text-charcoal font-medium">{data.complaint.category}</p>
                </div>
                <div>
                    <p class="text-xs text-warm-gray uppercase tracking-widest mb-1">ร้านอาหาร</p>
                    <p class="text-charcoal font-medium">{data.complaint.stall_name}</p>
                </div>
                <div>
                    <p class="text-xs text-warm-gray uppercase tracking-widest mb-1">โรงอาหาร</p>
                    <p class="text-charcoal font-medium">{data.complaint.canteen_name}</p>
                </div>
            </div>
            <div class="space-y-4">
                <div>
                    <p class="text-xs text-warm-gray uppercase tracking-widest mb-1">วันที่ร้องเรียน</p>
                    <p class="text-charcoal font-medium">{formatDate(data.complaint.complaint_date)}</p>
                </div>
                <div>
                    <p class="text-xs text-warm-gray uppercase tracking-widest mb-1">สถานะ</p>
                    <p class="text-charcoal font-medium">{data.complaint.status}</p>
                </div>
            </div>
        </div>

        <div class="mt-6 pt-6 border-t border-sand">
            <p class="text-xs text-warm-gray uppercase tracking-widest mb-2">รายละเอียด</p>
            <p class="text-charcoal leading-relaxed">{data.complaint.description}</p>
        </div>
    </div>

    <div>
        <h2 class="font-display text-2xl text-charcoal italic mb-6">
            การตอบกลับ ({data.responses.length})
        </h2>

        {#if data.responses.length === 0}
            <div class="bg-white border border-sand rounded-2xl p-8 text-center">
                <p class="text-warm-gray">ยังไม่มีการตอบกลับ</p>
            </div>
        {:else}
            <div class="space-y-3">
                {#each data.responses as response, i}
                    <div class="bg-white border border-sand rounded-2xl p-6">
                        <div class="flex items-center justify-between mb-3">
                            <span class="text-xs font-mono text-warm-gray">ตอบกลับ #{i + 1}</span>
                            <span class="text-xs text-warm-gray">{formatDate(response.response_date)}</span>
                        </div>
                        <p class="text-charcoal leading-relaxed">{response.message}</p>
                    </div>
                {/each}
            </div>
        {/if}
    </div>
</section>
