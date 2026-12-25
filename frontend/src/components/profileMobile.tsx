import { For, Show } from "solid-js";
import { formatEmail, isSaudagar, ProfilePageData } from "../types/user";
export interface ProfileMobileProps {
  data: ProfilePageData;
  onEditProfile?: () => void;
  onSeeAllMonthly?: () => void;
  onSeeAllClaimed?: () => void;
}

export function ProfileMobile(props: ProfileMobileProps) {
  const saudagar = () => isSaudagar(props.data.account);
  const roleLabel = () =>
    saudagar() ? (props.data.account as { role: string }).role : "User";

  return (
    <section class="bg fg mx-auto min-h-screen w-full max-w-md px-4 py-4">
      {/* Top Bar */}
      <div class="flex items-center justify-between">
        <button
          type="button"
          aria-label="Cari"
          class="bg-surface fg style-btn flex h-10 w-10 items-center justify-center text-sm font-bold"
        >
          ⌕
        </button>
        <span class="text-muted text-xs font-semibold uppercase">
          {roleLabel()}
        </span>
        <button
          type="button"
          aria-label="Notifikasi"
          class="bg-surface fg style-btn flex h-10 w-10 items-center justify-center text-sm font-bold"
        >
          🔔
        </button>
      </div>

      {/* Centered Avatar Overlapping Identity Card */}
      <div class="relative z-10 -mb-10 mt-3 flex justify-center">
        <div class="bg-surface style-box h-24 w-24 overflow-hidden p-1">
          <Show
            when={props.data.avatarUrl}
            fallback={
              <div class="bg-primary flex h-full w-full items-center justify-center text-xl font-bold text-surface">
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
      </div>

      {/* Identity Card */}
      <div class="bg-secondary style-box px-4 pb-5 pt-12 text-center">
        <div class="flex items-center justify-between gap-2">
          <span class="bg-surface fg style-pill px-3 py-1 text-xs font-semibold">
            {props.data.rating !== undefined
              ? `Rating: ${props.data.rating} ★`
              : `Role: ${roleLabel()}`}
          </span>

          <button
            type="button"
            onClick={() => props.onEditProfile?.()}
            class="bg-primary style-btn px-3.5 py-1.5 text-xs font-semibold"
          >
            Edit profile
          </button>
        </div>

        <h1 class="fg mt-3 text-xl font-bold">
          {props.data.displayName ?? props.data.account.username}
        </h1>
        <p class="text-muted text-xs">@{props.data.account.username}</p>
        <p class="text-muted mt-0.5 text-[11px]">
          {formatEmail(props.data.account.Email)}
        </p>
      </div>

      {/* Monthly Summary Card */}
      <div class="bg-surface style-box mt-4 p-4">
        <div class="flex items-center justify-between">
          <h2 class="fg text-base font-bold">This month</h2>
          <button
            type="button"
            onClick={() => props.onSeeAllMonthly?.()}
            class="bg-primary style-btn flex h-7 w-8 items-center justify-center text-xs font-bold"
          >
            →
          </button>
        </div>

        <div class="mt-3 grid grid-cols-3 gap-2.5">
          <For each={props.data.monthlyStats ?? props.data.stats.slice(0, 3)}>
            {(stat) => (
              <div class="bg style-pill px-2 py-3 text-center">
                <div class="text-primary text-xl font-bold">{stat.value}</div>
                <div class="text-muted mt-0.5 text-[11px]">{stat.label}</div>
              </div>
            )}
          </For>
        </div>
      </div>

      {/* Claimed / Featured Horizontal Strip */}
      <div class="bg-accent style-box mt-4 p-4">
        <div class="flex items-center justify-between">
          <h2 class="fg text-base font-bold">
            {saudagar() ? "Lapak & Klaim" : "Claimed"}
          </h2>
          <button
            type="button"
            onClick={() => props.onSeeAllClaimed?.()}
            class="bg-primary style-btn flex h-7 w-8 items-center justify-center text-xs font-bold"
          >
            →
          </button>
        </div>

        <div class="mt-3 flex gap-2.5 overflow-x-auto pb-1">
          <For each={props.data.claimedItems ?? props.data.featuredItems}>
            {(item) => (
              <div class="bg-surface style-box w-20 shrink-0 overflow-hidden p-1">
                <Show
                  when={item.imageUrl}
                  fallback={
                    <div class="bg-secondary fg flex h-24 w-full items-center justify-center p-1 text-center text-[10px] font-bold">
                      {item.title}
                    </div>
                  }
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    class="style-img h-24 w-full object-cover"
                  />
                </Show>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
