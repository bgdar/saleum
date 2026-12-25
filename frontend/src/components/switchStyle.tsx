import { For } from "solid-js";
import designStyles from "../data/switchTyleData.json";

export type StyleMode = (typeof designStyles)[number]["id"];

export interface DesignStyleItem {
  id: StyleMode;
  label: string;
  description?: string;
}

export interface StyleSwitcherProps {
  value: StyleMode;
  onChange: (mode: StyleMode) => void;
  items?: DesignStyleItem[];
}

export function StyleSwitcher(props: StyleSwitcherProps) {
  const styles = () => props.items ?? (designStyles as DesignStyleItem[]);

  return (
    <div class="flex gap-2">
      <For each={styles()}>
        {(item) => (
          <button
            type="button"
            class="ui-panel px-3 py-1.5 text-sm font-medium"
            aria-pressed={props.value === item.id}
            title={item.description}
            onClick={() => props.onChange(item.id)}
          >
            {item.label}
          </button>
        )}
      </For>
    </div>
  );
}
