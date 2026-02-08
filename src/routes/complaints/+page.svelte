<script lang="ts">
    import type { Complaint } from '$lib/types';

    let { data }: { data: { complaints: Complaint[] } } = $props();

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
    <title>การร้องเรียนทั้งหมด — Canteen Watch</title>
</svelte:head>

<section>
    <div class="flex items-end justify-between mb-10">
        <div>
            <p class="text-sm text-terracotta uppercase tracking-widest mb-2">Complaints</p>
            <h1 class="font-display text-4xl md:text-5xl text-charcoal italic">การร้องเรียนทั้งหมด</h1>
            <p class="mt-3 text-warm-gray">
                แสดงการร้องเรียนทั้งหมด {data.complaints.length} รายการ เรียงตามวันที่ล่าสุด
            </p>
        </div>
        <a
            href="/complaints/create"
            class="bg-terracotta text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-terracotta-light transition-colors duration-200"
        >
            + แจ้งร้องเรียน
        </a>
    </div>

    <div class="space-y-3">
        {#each data.complaints as complaint}
            <a
                href="/complaints/{complaint.complaint_id}"
                class="block bg-white border border-sand rounded-2xl p-6 hover:border-terracotta/30 hover:shadow-sm transition-all duration-300 group"
            >
                <div class="flex items-start justify-between gap-4">
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center gap-3 mb-3">
                            <span class="text-xs font-mono text-warm-gray">#{complaint.complaint_id}</span>
                            <span class="text-xs px-3 py-1 rounded-full {statusColor(complaint.status)}">
                                {complaint.status}
                            </span>
                            <span class="text-xs px-3 py-1 rounded-full bg-blue-steel/10 text-blue-steel border border-blue-steel/20">
                                {complaint.category}
                            </span>
                        </div>
                        <p class="text-charcoal font-medium group-hover:text-terracotta transition-colors duration-200 leading-relaxed">
                            {complaint.description}
                        </p>
                        <div class="flex items-center gap-2 mt-3">
                            <span class="text-sm text-warm-gray">{complaint.stall_name}</span>
                            <span class="text-warm-gray/40">·</span>
                            <span class="text-sm text-warm-gray">{complaint.canteen_name}</span>
                        </div>
                    </div>
                    <div class="text-right shrink-0">
                        <p class="text-xs text-warm-gray">
                            {formatDate(complaint.complaint_date)}
                        </p>
                    </div>
                </div>
            </a>
        {/each}
    </div>
</section>
