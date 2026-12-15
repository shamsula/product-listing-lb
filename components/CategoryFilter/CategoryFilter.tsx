"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { formatCategory } from "@/utils/format";
import { ALL_CATEGORIES_VALUE, CLASSES, IDS, LABELS } from "./constants";
import "./CategoryFilter.scss";

type CategoryFilterProps = {
  categories: string[];
  selected: string;
  onChange: (category: string) => void;
};

type Option = {
  value: string;
  label: string;
};

const getOptionClass = (isActive: boolean, isSelected: boolean): string =>
  [
    CLASSES.option,
    isActive && CLASSES.optionActiveMod,
    isSelected && CLASSES.optionSelectedMod,
  ]
    .filter(Boolean)
    .join(" ");

const CategoryFilter = ({ categories, selected, onChange }: CategoryFilterProps) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const options: Option[] = [
    { value: ALL_CATEGORIES_VALUE, label: LABELS.allCategories },
    ...categories.map((category) => ({
      value: category,
      label: formatCategory(category),
    })),
  ];
  const selectedIndex = options.findIndex((option) => option.value === selected);
  const selectedLabel = options[selectedIndex]?.label ?? LABELS.allCategories;
  const hasSelection = selected !== ALL_CATEGORIES_VALUE;

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: globalThis.MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    document.getElementById(IDS.option(activeIndex))?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  const close = () => {
    setOpen(false);
    setActiveIndex(-1);
  };

  const select = (value: string) => {
    onChange(value);
    close();
    buttonRef.current?.focus();
  };

  const handleButtonClick = () => {
    if (open) {
      close();
    } else {
      // Mouse open: no pre-highlighted option; keyboard highlight stays keyboard-only.
      setActiveIndex(-1);
      setOpen(true);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) {
          setActiveIndex(selectedIndex);
          setOpen(true);
        } else {
          setActiveIndex((index) => Math.min(index + 1, options.length - 1));
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) {
          setActiveIndex(selectedIndex);
          setOpen(true);
        } else {
          setActiveIndex((index) => Math.max(index - 1, 0));
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (!open) {
          setActiveIndex(selectedIndex);
          setOpen(true);
        } else if (activeIndex >= 0) {
          select(options[activeIndex].value);
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          close();
        }
        break;
      case "Home":
        if (open) {
          event.preventDefault();
          setActiveIndex(0);
        }
        break;
      case "End":
        if (open) {
          event.preventDefault();
          setActiveIndex(options.length - 1);
        }
        break;
      case "Tab":
        if (open) close();
        break;
    }
  };

  const handleListMouseDown = (event: MouseEvent) => {
    // Keep focus on the trigger so arrow keys keep working after a mouse click.
    event.preventDefault();
  };

  return (
    <div className={CLASSES.root} ref={rootRef}>
      <span className={CLASSES.label} id={IDS.label}>
        {LABELS.label}
      </span>
      <div className={CLASSES.box}>
        <button
          type="button"
          id={IDS.button}
          ref={buttonRef}
          role="combobox"
          aria-expanded={open}
          aria-controls={IDS.listbox}
          aria-haspopup="listbox"
          aria-labelledby={`${IDS.label} ${IDS.button}`}
          aria-activedescendant={open && activeIndex >= 0 ? IDS.option(activeIndex) : undefined}
          className={hasSelection ? CLASSES.buttonActive : CLASSES.button}
          onClick={handleButtonClick}
          onKeyDown={handleKeyDown}
        >
          {selectedLabel}
        </button>
        {hasSelection && (
          <button
            type="button"
            className={CLASSES.clear}
            aria-label={LABELS.clearAria}
            onClick={() => select(ALL_CATEGORIES_VALUE)}
          >
            {LABELS.clearIcon}
          </button>
        )}
        <span className={open ? CLASSES.chevronOpen : CLASSES.chevron} aria-hidden="true">
          {LABELS.chevron}
        </span>
        {open && (
          <ul
            id={IDS.listbox}
            role="listbox"
            aria-labelledby={IDS.label}
            className={CLASSES.list}
            onMouseDown={handleListMouseDown}
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                id={IDS.option(index)}
                role="option"
                aria-selected={option.value === selected}
                className={getOptionClass(index === activeIndex, option.value === selected)}
                onClick={() => select(option.value)}
              >
                <span className={CLASSES.optionText}>{option.label}</span>
                {option.value === selected && (
                  <span className={CLASSES.check} aria-hidden="true">
                    {LABELS.check}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CategoryFilter;