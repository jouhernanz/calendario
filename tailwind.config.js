export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  // Colores de eventos guardados con la paleta anterior: se mantienen para que no pierdan su color.
  safelist: [
    'bg-blue-500', 'bg-emerald-500', 'bg-green-500', 'bg-rose-500', 'bg-red-500',
    'bg-purple-500', 'bg-amber-400', 'bg-yellow-500', 'bg-pink-500',
  ],
  theme: {
    extend: {
      // Letra fina y geométrica para la cabecera y los números del calendario.
      fontFamily: {
        display: ['Saira', 'system-ui', 'sans-serif'],
        sans: ['Saira', 'system-ui', 'sans-serif'],
      },
      // Paleta "olas al atardecer", sacada del póster de referencia.
      colors: {
        ola: {
          cielo: '#BFD3EE',     // azul cielo claro
          bruma: '#E4E8F7',     // bruma lavanda muy clara
          melocoton: '#F8DCCF', // melocotón del horizonte
          rosa: '#F4A3B8',      // sol rosa
          coral: '#EF9A86',     // coral del título
          fresa: '#C9456E',     // rosa intenso para resaltar (hoy, borrar)
          lavanda: '#A7A9E6',   // lavanda del agua
          azul: '#4C67C9',      // azul océano
          indigo: '#2E3A8C',    // índigo profundo
          noche: '#1A2160',     // azul noche para textos
        },
      },
    },
  },
  plugins: [],
}
