<template>
  <ItemsListing
    fill-height
    itemtype="radios"
    path="livestreams"
    :show-duration="false"
    :show-provider="false"
    :load-items="loadItems"
    :title="$t('live_streams')"
    :icon="MonitorPlay"
  />
</template>

<script setup lang="ts">
import { withLiveVideo } from "@/amusic/liveStreams";
import ItemsListing from "@/components/ItemsListing.vue";
import api from "@/plugins/api";
import { MonitorPlay } from "@lucide/vue";

defineOptions({ name: "LiveStreams" });

// more than any library holds; the listing itself does not page
const ALL_STATIONS = 500;

const loadItems = async () =>
  withLiveVideo(await api.getLibraryRadios(undefined, undefined, ALL_STATIONS));
</script>
