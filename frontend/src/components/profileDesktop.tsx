import { For, Show, createSignal } from "solid-js";
import { formatEmail, isSaudagar, ProfilePageData } from "../types/user";
export interface ProfileDesktopProps {
  data: ProfilePageData;
  isFollowing?: boolean;
  onFollowToggle?: () => void;
  onContact?: () => void;
}

export function ProfileDesktop(props: ProfileDesktopProps) {
  const [activeTab, setActiveTab] = createSignal(props.data.tabs?.[0] ?? "Karya");

  const saudagar = () => isSaudagar(props.data.account);
  const roleLabel = () =>
    saudagar() ? (props.data.account as { role: string }).role : "User";

  return (
    <section class="bg fg min-h-screen w-full">
      {/* Top Banner */}
      <div
        class="h-36 w-full border-b border-theme"
        style={{
          background:
            props.data.bannerGradient ??
            "linear-gradient(90deg, var(--secondary) 0%, var(--bg-main) 55%, var(--accent) 100%)",
        }}
      />

      <div class="mx-auto max-w-6xl px-6 pb-12">
        {/* Header Row */}
        <div class="-mt-14 flex flex-wrap items-end justify-between gap-6">
          <div class="flex flex-wrap items-end gap-6">
            {/* Avatar */}
            <div class="bg-surface style-box h-36 w-36 overflow-hidden p-1">
              <Show
                when={props.data.avatarUrl}
                fallback={
                  <div class="bg-secondary flex h-full w-full items-center justify-center text-3xl font-bold fg">
                    {props.data.account.username.slice(0, 2).toUpperCase()}
                  </div>
                }
              >
                <img
                  src={props.data.avatarUrl}
                  alt={props.data.account.username}
                  class="style-img h-full w-full object-cover"
                />
              </Show>
            </div>

            {/* Identity */}
            <div class="pt-16">
              <div class="flex flex-wrap items-center gap-2.5">
                <h1 class="text-3xl font-bold tracking-tight fg">
                  {props.data.displayName ?? props.data.account.username}
                </h1>
                <span class="bg-primary style-pill px-2.5 py-0.5 text-xs font-semibold uppercase">
                  {roleLabel()}
                </span>
                <Show when={saudagar()}>
                  <span class="bg-accent style-pill px-2.5 py-0.5 text-xs font-semibold">
                    ID: {props.data.account.id}
                  </span>
                </Show>
              </div>

              <p class="text-muted mt-1 text-sm">
                @{props.data.account.username} · {formatEmail(props.data.account.Email)}
              </p>

              <Show when={props.data.tagline || props.data.location}>
                <p class="fg mt-1.5 text-sm">
                  {props.data.tagline}
                  <Show when={props.data.tagline && props.data.location}> · </Show>
                  <span class="text-muted">{props.data.location}</span>
                </p>
              </Show>

              {/* Action Buttons */}
              <div class="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => props.onFollowToggle?.()}
                  class="bg-primary style-btn px-4 py-2 text-sm font-semibold"
                >
                  {props.isFollowing ? "Following" : "Follow"}
                </button>
                <button
                  type="button"
                  onClick={() => props.onContact?.()}
                  class="bg-surface fg style-btn px-4 py-2 text-sm font-semibold"
                >
                  {saudagar() ? "Hubungi Saudagar" : "Get in touch"}
                </button>
              </div>
            </div>
          </div>

          {/* Badges & Key Stats */}
          <div class="flex flex-col items-end gap-4 pt-16">
            <Show when={props.data.badges && props.data.badges.length > 0}>
              <div class="flex items-center gap-2">
                <For each={props.data.badges}>
                  {(badge) => (
                    <span class="bg-accent style-pill flex h-9 w-9 items-center justify-center text-xs font-bold">
                      {badge}
                    </span>
                  )}
                </For>
              </div>
            </Show>

            <div class="flex items-center gap-8">
              <For each={props.data.stats}>
                {(stat) => (
                  <div class="text-left">
                    <div class="text-muted text-xs">{stat.label}</div>
                    <div class="fg text-2xl font-bold">{stat.value}</div>
                  </div>
                )}
              </For>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div class="mt-10 flex gap-6 border-b border-theme">
          <For each={props.data.tabs ?? ["Karya", "Koleksi", "Tentang"]}>
            {(tab) => (
              <button
                type="button"
                onClick={() => setActiveTab(tab)}
                class={`pb-3 text-sm font-semibold transition-colors ${
                  activeTab() === tab
                    ? "fg border-b-2 border-primary"
                    : "text-muted hover:fg"
                }`}
              >
                {tab}
              </button>
            )}
          </For>
        </div>

        {/* Content Grid */}
        <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <For each={props.data.featuredItems}>
            {(item) => (
              <article class="bg-surface style-box overflow-hidden p-4">
                <Show when={item.imageUrl}>
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    class="style-img mb-3 h-40 w-full object-cover"
                  />
                </Show>
                <div class="flex items-start justify-between gap-2">
                  <h2 class="fg text-base font-bold">{item.title}</h2>
                  <Show when={item.badge}>
                    <span class="bg-secondary style-pill px-2 py-0.5 text-xs font-medium">
                      {item.badge}
                    </span>
                  </Show>
                </div>
                <Show when={item.subtitle}>
                  <p class="text-muted mt-1 text-xs">{item.subtitle}</p>
                </Show>
              </article>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
