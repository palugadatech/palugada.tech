import React from "react";

const Products = () => {
  return (
    <section id="products" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            Produk Kami
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <a
            href="https://kenangin.biz.id"
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="aspect-video overflow-hidden rounded-[2rem] border border-slate-100 bg-slate-100 shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">
              <img
                src="/products/ui1_kenangin.png"
                alt="Tampilan produk Kenangin"
                width="1920"
                height="883"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="mt-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                Platform Event
              </p>
              <h3 className="text-2xl font-bold text-slate-900 transition-colors group-hover:text-blue-600 md:text-3xl">
                Kenangin
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600 md:text-lg">
                Platform berbagi foto acara secara real-time berbasis QR Code dan
                tautan publik yang memungkinkan tamu mengunggah foto tanpa perlu
                mengunduh aplikasi atau membuat akun.
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
