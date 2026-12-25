import { For, Show, createSignal } from "solid-js";
import type { NavbarType } from "../types/navbar";
import { Dynamic } from "@solidjs/web";

export interface VerticalNavbarProps {
  items: NavbarType[];
  activePath?: string;
  onNavigate?: (item: NavbarType, event: MouseEvent) => void;
  /** Opsional: tutup otomatis cabang lain saat satu cabang dibuka */
  accordion?: boolean;
  class?: string;
}

export function VerticalNavbar(props: VerticalNavbarProps) {
  const [openIds, setOpenIds] = createSignal<Set<string>>(new Set());

  const isOpen = (id: string) => openIds().has(id);

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (props.accordion) {
          next.clear();
        }
        next.add(id);
      }
      return next;
    });
  };

  const handleItemClick = (item: NavbarType, e: MouseEvent) => {
    const hasSub = Boolean(item.subMenu && item.subMenu.length > 0);
    if (hasSub) {
      e.preventDefault();
      toggleOpen(item.id);
    }
    props.onNavigate?.(item, e);
  };

  const NavBranch = (branchProps: {
    nodes: NavbarType[];
    depth: number;
  }) => {
    return (
      <ul
        class={
          branchProps.depth > 0
            ? "nav-tree-branch mt-1 space-y-1"
            : "space-y-1.5"
        }
        role={branchProps.depth > 0 ? "group" : undefined}
      >
        <For each={branchProps.nodes}>
          {(item) => {
            const hasSub = () => Boolean(item.subMenu && item.subMenu.length > 0);
            const expanded = () => isOpen(item.id);
            const isActive = () => props.activePath === item.pathName;

            return (
              <li class={branchProps.depth > 0 ? "nav-tree-item" : "relative"}>
                <div class="flex items-center">
                  <a
                    href={item.pathName}
                    aria-expanded={hasSub() ? expanded() : undefined}
                    aria-current={isActive() ? "page" : undefined}
                    onClick={(e) => handleItemClick(item, e)}
                    class={`style-btn flex w-full items-center justify-between gap-2.5 px-3 py-2 text-sm font-medium ${isActive()
                      ? "bg-primary"
                      : branchProps.depth === 0
                        ? "bg-surface fg"
                        : "bg fg"
                      }`}
                  >
                    <span class="flex min-w-0 items-center gap-2.5">



                      <Dynamic component={item.icon} size={20} class={`h-4 w-4 shrink-0 ${isActive() ? "" : "text-primary"}`} />

                      <span class="truncate">{item.label}</span>
                    </span>

                    <Show when={hasSub()}>
                      <span
                        class="text-xs font-bold opacity-80"
                        aria-hidden="true"
                      >
                        {expanded() ? "−" : "+"}
                      </span>
                    </Show>
                  </a>
                </div>

                {/* Muncul HANYA ketika item induk diklik */}
                <Show when={hasSub() && expanded()}>
                  <NavBranch
                    nodes={item.subMenu!}
                    depth={branchProps.depth + 1}
                  />
                </Show>
              </li>
            );
          }}
        </For>
      </ul>
    );
  };

  return (
    <nav
      aria-label="Navigasi Utama"
      class={`bg-surface fg style-box w-full max-w-xs p-3 ${props.class ?? ""}`}
    >
      <NavBranch nodes={props.items} depth={0} />
    </nav>
  );
}
