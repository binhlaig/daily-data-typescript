

// "use client";
// import React, { useRef } from "react";

// type GlowCardProps<TCard> = {
//   card: TCard;
//   index: number;
//   children?: React.ReactNode;
//   review?: React.ReactNode; // optional
// };

// const GlowCard = <TCard,>({ index, children, review }: GlowCardProps<TCard>) => {
//   // refs for all the cards
//   const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

//   // when mouse moves over a card, rotate the glow effect
//   const handleMouseMove =
//     (i: number) => (e: React.MouseEvent<HTMLDivElement>) => {
//       const el = cardRefs.current[i];
//       if (!el) return;

//       const rect = el.getBoundingClientRect();
//       const mouseX = e.clientX - rect.left - rect.width / 2;
//       const mouseY = e.clientY - rect.top - rect.height / 2;

//       let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);
//       angle = (angle + 360) % 360;

//       // set the angle as a CSS variable
//       el.style.setProperty("--start", String(angle + 60));
//     };

//   return (
//     <div
//       ref={(el) => {
//         cardRefs.current[index] = el;
//       }}
//       onMouseMove={handleMouseMove(index)}
//       className="card card-border timeline-card rounded-xl p-10 mb-5 break-inside-avoid-column"
//     >
//       <div className="glow" />

//       <div className="flex items-center gap-1 mb-5">
//         {Array.from({ length: 5 }, (_, i) => (
//           <img key={i} src="/images/star.png" alt="star" className="size-5" />
//         ))}
//       </div>

//       {/* review ပါရင်ပဲပြ */}
//       {review ? (
//         <div className="mb-5">
//           <p className="text-white-50 text-lg">{review}</p>
//         </div>
//       ) : null}

//       {children}
//     </div>
//   );
// };

// export default GlowCard;




import React, { useRef } from "react";

type GlowCardProps<TCard> = {
  card: TCard;
  index: number;
  children?: React.ReactNode;
  review?: React.ReactNode;
};

const GlowCard = <TCard,>({ index, children, review }: GlowCardProps<TCard>) => {
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const handleMouseMove =
    (i: number) => (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRefs.current[i];
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const mouseX = e.clientX - rect.left - rect.width / 2;
      const mouseY = e.clientY - rect.top - rect.height / 2;

      let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);
      angle = (angle + 360) % 360;

      el.style.setProperty("--start", String(angle + 60));
    };

  return (
    <div
      ref={(el) => {
        cardRefs.current[index] = el;
      }}
      onMouseMove={handleMouseMove(index)}
      className="card card-border timeline-card rounded-xl p-10 mb-5 break-inside-avoid-column relative"
    >
      <div className="glow" />

      <div className="flex items-center gap-1 mb-5">
        {Array.from({ length: 5 }, (_, i) => (
          <img key={i} src="/images/star.png" alt="star" className="size-5" />
        ))}
      </div>

      {review ? (
        <div className="mb-5">
          <p className="text-white-50 text-lg">{review}</p>
        </div>
      ) : null}

      {children}
    </div>
  );
};

export default GlowCard;
