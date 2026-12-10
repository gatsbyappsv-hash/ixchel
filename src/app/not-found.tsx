import React from "react";
import Button from "@/components/ui/Button";
import { PottedPlant, ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-16 bg-crema text-center">
      <div className="w-20 h-20 rounded-full bg-crema-tint border border-crema-dark flex items-center justify-center text-terracotta mb-6">
        <PottedPlant size={40} weight="duotone" />
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-salvia-dark mb-2">
        Error 404
      </span>
      <h1 className="font-sans font-extrabold text-3xl sm:text-4xl text-tierra mb-3">
        No encontramos esta página
      </h1>
      <p className="text-sm text-tierra-muted max-w-md leading-relaxed mb-8">
        Es posible que el enlace haya cambiado o que la pieza ya no esté en esa
        dirección. Puedes volver a explorar nuestras macetas artesanales en el
        catálogo.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          href="/catalogo"
          variant="primary"
          size="lg"
          rightIcon={<ArrowRight size={18} weight="bold" />}
        >
          Ver catálogo de macetas
        </Button>
        <Button href="/" variant="outline" size="lg">
          Volver al inicio
        </Button>
      </div>
    </div>
  );
}
