import React, { useState } from "react";

// Props accepted by the ListGroup component
interface ListGroupProps {
  /** Heading text shown above the list */
  heading: string;
  /** Array of string labels to render as clickable list items */
  items: string[];
  /** Optional index of the item that should be highlighted initially */
  initialIndex?: number;
  /** Optional callback fired with the clicked item's label */
  onItemClick?: (item: string) => void;
}

/**
 * Reusable Bootstrap list group with active-item selection.
 */
const ListGroup: React.FC<ListGroupProps> = ({
  heading,
  items,
  initialIndex,
  onItemClick,
}) => {
  // Track which item index is currently active (null means nothing is selected)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    initialIndex ?? null,
  );

  // Update the active item highlight and notify the parent component
  const handleClick = (
    event: React.MouseEvent<HTMLLIElement>,
    index: number,
    item: string,
  ) => {
    console.log(`Item index: ${index}`, event);

    setSelectedIndex(index);

    // Call onItemClick only if the parent provided it
    onItemClick?.(item);
  };

  return (
    <>
      <h3>{heading}</h3>

      {/* Show a fallback message when the items array is empty */}
      {items.length === 0 ? (
        <p>No items available.</p>
      ) : (
        <ul className="list-group">
          {items.map((item, index) => (
            <li
              key={item}
              // Add Bootstrap's "active" class to highlight the selected item
              className={`list-group-item ${
                selectedIndex === index ? "active" : ""
              }`}
              onClick={(e) => handleClick(e, index, item)}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default ListGroup;
