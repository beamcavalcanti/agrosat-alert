import RegiaoClient from "./RegiaoClient";

export function generateStaticParams() {
  return [
    { id: "ribeirao-preto" },
    { id: "bauru" },
    { id: "campinas" },
    { id: "ponta-grossa" },
    { id: "pelotas" },
    { id: "montes-claros" },
    { id: "londrina" },
    { id: "petrolina" },
  ];
}

export default function RegiaoPage({ params }: { params: { id: string } }) {
  return <RegiaoClient id={params.id} />;
}

