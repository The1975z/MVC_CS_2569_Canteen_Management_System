<script lang="ts">
    import type { Stall, Canteen } from '$lib/types';

    let { data }: { data: { stalls: Stall[]; canteens: Canteen[] } } = $props();

    const complaintBadge = (count: number) => {
        if (count === 0) return 'bg-sage/15 text-sage border border-sage/30';
        if (count <= 2) return 'bg-amber/15 text-amber border border-amber/30';
        return 'bg-red-warm/15 text-red-warm border border-red-warm/30';
    };
</script>

<svelte:head>
    <title>ร้านอาหาร — Canteen Watch</title>
</svelte:head>

<section>
    <div class="mb-10">
        <p class="text-sm text-terracotta uppercase tracking-widest mb-2">Stalls</p>
        <h1 class="font-display text-4xl md:text-5xl text-charcoal italic">ร้านอาหาร</h1>
        <p class="mt-3 text-warm-gray">
            แสดงร้านอาหารทั้งหมด {data.stalls.length} ร้าน และจำนวนการร้องเรียนของแต่ละร้าน
        </p>
    </div>

    {#each data.canteens as canteen}
        {@const canteenStalls = data.stalls.filter((s) => s.canteen_id === canteen.canteen_id)}
        <div class="mb-10">
            <div class="flex items-center gap-3 mb-4">
                <h2 class="font-display text-xl text-charcoal italic">{canteen.canteen_name}</h2>
                <span class="text-xs text-warm-gray">({canteen.location})</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {#each canteenStalls as stall}
                    <div class="bg-white border border-sand rounded-2xl p-6 hover:border-terracotta/20 transition-all duration-300">
                        <div class="flex items-start justify-between mb-3">
                            <div>
                                <p class="text-xs font-mono text-warm-gray mb-1">#{stall.stall_id}</p>
                                <h3 class="text-charcoal font-medium text-lg">{stall.stall_name}</h3>
                            </div>
                            <span class="text-xs px-3 py-1 rounded-full {complaintBadge(stall.complaint_count)}">
                                {stall.complaint_count} ร้องเรียน
                            </span>
                        </div>
                        <p class="text-sm text-warm-gray">{canteen.canteen_name}</p>
                    </div>
                {/each}
            </div>
        </div>
    {/each}
</section>
