"use client";

import React from "react";
import Modal from "react-modal";

type ModalStoryProps = {
  isOpen: boolean;
  title?: string;
  subtitle?: string;
  description?: string;
  onRequestClose: () => void;
};

// Set the app element for accessibility
if (typeof window !== "undefined") {
  Modal.setAppElement("body");
}

export const ModalStory: React.FC<ModalStoryProps> = ({
  isOpen,
  title,
  subtitle,
  description,
  onRequestClose,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Về Masterise Group - Chi tiết"
      style={{
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.75)",
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        },
        content: {
          position: "relative",
          top: "auto",
          left: "auto",
          right: "auto",
          bottom: "auto",
          border: "none",
          borderRadius: "10px",
          maxWidth: "600px",
          maxHeight: "80vh",
          overflow: "hidden",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          background: "linear-gradient(180deg, #F6F0EA 0%, #CFBEA8 100%)",
        },
      }}
    >
      <div className="relative h-full p-5 flex flex-col md:p-10">
        <button
          type="button"
          className="absolute w-11 h-11 flex items-center justify-center top-0 right-0 cursor-pointer border-primary/40 border-2  p-2"
          onClick={onRequestClose}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 15 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14 1.00007L1 13M14 12.9999L1 1"
              stroke="#876C47"
              stroke-width="1.14"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <div className="text-primary mb-1 text-3xl md:text-5xl text-center font-bold uppercase">
          {title}
        </div>
        <div className="text-primary mb-6 text-base md:text-2xl text-center font-bold uppercase">
          {subtitle}
        </div>
        <div
          className="text-primary flex-1 leading-[1.5] text-justify max-h-[210px] overflow-y-auto"
          dangerouslySetInnerHTML={{
            __html: description || "",
          }}
        />
      </div>
    </Modal>
  );
};
