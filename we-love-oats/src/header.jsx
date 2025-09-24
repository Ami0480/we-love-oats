import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugHot } from "@fortawesome/free-solid-svg-icons";

export default function Header() {
  return (
    <div className="container">
      <FontAwesomeIcon icon={faMugHot} />
    </div>
  );
}
