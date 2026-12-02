"use client";

import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { useId, useRef } from "react";

export interface Captura {
  arquivo: string;
  rota: string;
  viewport: { width: number; height: number };
}

export function CapturaEvolucao({ captura, rotulo, alt }: { captura: Captura; rotulo: string; alt: string }) {
  const id = useId();
  const modal = useRef<HTMLDialogElement>(null);
  const fechar = useRef<HTMLButtonElement>(null);
  const ampliar = useRef<HTMLButtonElement>(null);
  const { arquivo, viewport } = captura;
  const imagem = { src: arquivo, width: viewport.width, height: viewport.height, unoptimized: true };

  return (
    <figure className="m-0 grid min-w-0 content-start gap-2">
      <p className="m-0 font-semibold">{rotulo}</p>
      <button
        ref={ampliar}
        type="button"
        className="mx-auto grid w-full cursor-zoom-in justify-items-center gap-2 rounded-xl border border-[#c8bdb5] bg-[#f7f4ee] p-2 text-center"
        aria-label={`Ampliar ${rotulo.toLowerCase()} — ${alt}`}
        onClick={() => {
          modal.current?.showModal();
          fechar.current?.focus();
        }}
      >
        <Image {...imagem} alt={alt} className="h-auto max-h-[34rem] w-auto max-w-full rounded-lg object-contain" />
        <span className="flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
          <Maximize2 size={16} aria-hidden="true" /> Ampliar captura
        </span>
      </button>
      <figcaption className="text-sm text-[#5f5a57]">{alt}</figcaption>
      <dialog
        ref={modal}
        aria-labelledby={id}
        onClose={() => ampliar.current?.focus()}
        className="fixed inset-0 m-auto max-h-[94dvh] w-[96vw] max-w-[96rem] overflow-auto rounded-2xl border border-[#c8bdb5] bg-white p-3 text-[#2e1f17] backdrop:bg-[#2e1f17]/80 sm:p-5"
      >
        <div className="sticky top-0 z-10 mb-3 flex flex-wrap items-center justify-between gap-2 bg-white p-2">
          <h4 className="m-0 text-lg font-semibold" id={id}>{rotulo}</h4>
          <div className="flex flex-wrap gap-2">
            <a className="button-secondary" href={arquivo}>Abrir imagem original</a>
            <button ref={fechar} className="button-secondary" type="button" onClick={() => modal.current?.close()}>
              <X size={18} aria-hidden="true" /> Fechar
            </button>
          </div>
        </div>
        <Image {...imagem} alt={alt} className="mx-auto h-auto max-w-full rounded-xl object-contain" />
      </dialog>
    </figure>
  );
}
