<script lang="ts">
    import type { Complaint, Stats } from '$lib/types';

    let { data }: { data: { stats: Stats; recentComplaints: Complaint[] } } = $props();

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

<section class="mb-16">
    <div class="mb-10">
        <h1 class="font-display text-5xl md:text-6xl text-charcoal italic leading-tight">
            ระบบติดตาม<br/>การร้องเรียน
        </h1>
        <p class="mt-4 text-warm-gray text-lg max-w-xl leading-relaxed">
            ติดตามและจัดการการร้องเรียนคุณภาพอาหารในโรงอาหาร
            เพื่อยกระดับมาตรฐานอาหารให้ดียิ่งขึ้น
        </p>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white border border-sand rounded-2xl p-6">
            <p class="text-3xl font-display italic text-charcoal">{data.stats.totalComplaints}</p>
            <p class="text-sm text-warm-gray mt-1">ร้องเรียนทั้งหมด</p>
        </div>
        <div class="bg-white border border-sand rounded-2xl p-6">
            <p class="text-3xl font-display italic text-amber">{data.stats.pendingComplaints}</p>
            <p class="text-sm text-warm-gray mt-1">รอตรวจสอบ</p>
        </div>
        <div class="bg-white border border-sand rounded-2xl p-6">
            <p class="text-3xl font-display italic text-sage">{data.stats.resolvedComplaints}</p>
            <p class="text-sm text-warm-gray mt-1">ดำเนินการแล้ว</p>
        </div>
        <div class="bg-white border border-sand rounded-2xl p-6">
            <p class="text-3xl font-display italic text-terracotta">{data.stats.totalStalls}</p>
            <p class="text-sm text-warm-gray mt-1">ร้านอาหาร</p>
        </div>
    </div>
</section>

<section>
    <div class="flex items-center justify-between mb-6">
        <h2 class="font-display text-2xl text-charcoal italic">การร้องเรียนล่าสุด</h2>
        <a href="/complaints" class="text-sm text-terracotta hover:text-terracotta-light transition-colors duration-200">
            ดูทั้งหมด →
        </a>
    </div>

    <div class="space-y-3">
        {#each data.recentComplaints as complaint}
            <a
                href="/complaints/{complaint.complaint_id}"
                class="block bg-white border border-sand rounded-2xl p-5 hover:border-terracotta/30 transition-all duration-300 group"
            >
                <div class="flex items-start justify-between gap-4">
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center gap-3 mb-2">
                            <span class="text-xs px-3 py-1 rounded-full {statusColor(complaint.status)}">
                                {complaint.status}
                            </span>
                            <span class="text-xs text-warm-gray">{complaint.category}</span>
                        </div>
                        <p class="text-charcoal font-medium truncate group-hover:text-terracotta transition-colors duration-200">
                            {complaint.description}
                        </p>
                        <p class="text-sm text-warm-gray mt-1">
                            {complaint.stall_name} · {complaint.canteen_name}
                        </p>
                    </div>
                    <p class="text-xs text-warm-gray whitespace-nowrap">
                        {formatDate(complaint.complaint_date)}
                    </p>
                </div>
            </a>
        {/each}
    </div>
</section>
