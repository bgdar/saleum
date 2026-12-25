
import { Show } from "solid-js";
import { AiOutlineMenu, AiOutlineClose } from "solid-icons/ai";

interface BtnMobileMenuProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function BtnMobileMenu(props: BtnMobileMenuProps) {
  return (
    <button
      type="button"
      onClick={() => props.onToggle()}
      aria-label={props.isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
      class="fixed bottom-5 left-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-primary text-surface shadow-lg border border-line transition-transform active:scale-95 cursor-pointer lg:hidden"
    >
      <Show when={props.isOpen} fallback={<AiOutlineMenu size={22} />}>
        <AiOutlineClose size={22} />
      </Show>
    </button>
  );
}
