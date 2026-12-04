(function () {
    var PROGRESO_KEY = 'powergym_progreso';
    var CHECKS_KEY = 'powergym_rutina_checks';

    var RUTINAS = {
        'Hipertrofia': [
            { id: 'hip1', nombre: 'Press de banca plano con barra', detalle: '4 series x 10 reps · Descanso 90s' },
            { id: 'hip2', nombre: 'Sentadilla libre con barra', detalle: '4 series x 8-10 reps · Descanso 120s' },
            { id: 'hip3', nombre: 'Jalón al pecho en polea alta', detalle: '4 series x 12 reps · Descanso 75s' },
            { id: 'hip4', nombre: 'Elevaciones laterales + Curl bíceps', detalle: '3 series x 15 reps · Descanso 60s' }
        ],
        'Definición': [
            { id: 'def1', nombre: 'Circuito HIIT: Kettlebell Swing + Burpees', detalle: '5 rondas x 45s · Descanso 30s' },
            { id: 'def2', nombre: 'Zancadas caminando con mancuernas', detalle: '4 series x 20 pasos · Descanso 45s' },
            { id: 'def3', nombre: 'Remo en máquina + Fondos en paralelas', detalle: '4 series x 15 reps · Descanso 45s' },
            { id: 'def4', nombre: 'Sprints en bicicleta / remo ergómetro', detalle: '10 intervalos x 30s · Descanso 30s' }
        ],
        'Fuerza': [
            { id: 'fue1', nombre: 'Peso muerto convencional (85% 1RM)', detalle: '5 series x 5 reps · Descanso 180s' },
            { id: 'fue2', nombre: 'Press militar estricto con barra', detalle: '5 series x 5 reps · Descanso 150s' },
            { id: 'fue3', nombre: 'Sentadilla frontal pesada', detalle: '4 series x 6 reps · Descanso 150s' },
            { id: 'fue4', nombre: 'Dominadas lastradas', detalle: '4 series x 6 reps · Descanso 120s' }
        ]
    };

    function cargarHistorial() {
        try {
            var data = JSON.parse(localStorage.getItem(PROGRESO_KEY));
            if (data && data.length) return data;
        } catch (e) { }
        return [
            { id: 1, fecha: '2026-10-15', peso: 76.0, altura: 175, imc: 24.8, categoria: 'Peso normal' },
            { id: 2, fecha: '2026-11-15', peso: 74.2, altura: 175, imc: 24.2, categoria: 'Peso normal' }
        ];
    }

    function guardarHistorial(lista) {
        localStorage.setItem(PROGRESO_KEY, JSON.stringify(lista));
    }

    function obtenerCategoria(imc) {
        if (imc < 18.5) return { texto: 'Bajo peso', clase: 'bg-sky-500/20 text-sky-400' };
        if (imc < 25) return { texto: 'Peso normal', clase: 'bg-emerald-500/20 text-emerald-400' };
        if (imc < 30) return { texto: 'Sobrepeso', clase: 'bg-amber-400/20 text-amber-300' };
        return { texto: 'Obesidad', clase: 'bg-red-500/20 text-red-400' };
    }

    function renderizarTabla() {
        var tbody = document.getElementById('tabla-progreso');
        if (!tbody) return;
        var historial = cargarHistorial();
        tbody.innerHTML = '';

        historial.forEach(function (item) {
            var cat = obtenerCategoria(item.imc);
            var tr = document.createElement('tr');
            tr.className = 'hover:bg-neutral-800/60 transition';
            tr.innerHTML =
                '<td class="py-3 px-4 font-mono text-xs text-neutral-300">' + item.fecha + '</td>' +
                '<td class="py-3 px-4 font-bold text-white">' + item.peso + ' kg</td>' +
                '<td class="py-3 px-4 font-extrabold text-red-500">' + item.imc + '</td>' +
                '<td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full text-xs font-bold ' + cat.clase + '">' + cat.texto + '</span></td>' +
                '<td class="py-3 px-4 text-right"><button type="button" data-id="' + item.id + '" class="btn-del-prog text-xs text-neutral-400 hover:text-red-500 cursor-pointer">✕</button></td>';
            tbody.appendChild(tr);
        });

        document.querySelectorAll('.btn-del-prog').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var id = Number(this.getAttribute('data-id'));
                var filtrado = cargarHistorial().filter(function (x) { return x.id !== id; });
                guardarHistorial(filtrado);
                renderizarTabla();
            });
        });
    }

    function cargarChecks() {
        try { return JSON.parse(localStorage.getItem(CHECKS_KEY)) || {}; }
        catch (e) { return {}; }
    }

    function renderizarRutina() {
        var select = document.getElementById('rutina-objetivo');
        var contenedor = document.getElementById('lista-rutina');
        if (!select || !contenedor) return;

        var objetivo = select.value;
        var ejercicios = RUTINAS[objetivo] || [];
        var checks = cargarChecks();
        var completados = 0;

        contenedor.innerHTML = '';
        ejercicios.forEach(function (ej) {
            var done = !!checks[ej.id];
            if (done) completados++;

            var label = document.createElement('label');
            label.className = 'flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ' +
                (done ? 'bg-red-600/10 border-red-600/50' : 'bg-neutral-800/70 border-neutral-700 hover:border-neutral-600');

            var checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = done;
            checkbox.className = 'mt-1 w-4 h-4 accent-red-600 cursor-pointer';
            checkbox.addEventListener('change', function () {
                var actuales = cargarChecks();
                actuales[ej.id] = this.checked;
                localStorage.setItem(CHECKS_KEY, JSON.stringify(actuales));
                renderizarRutina();
            });

            var info = document.createElement('div');
            info.innerHTML =
                '<p class="font-bold text-sm ' + (done ? 'line-through text-neutral-400' : 'text-white') + '">' + ej.nombre + '</p>' +
                '<p class="text-xs text-neutral-400 mt-0.5">' + ej.detalle + '</p>';

            label.appendChild(checkbox);
            label.appendChild(info);
            contenedor.appendChild(label);
        });

        var pct = ejercicios.length ? Math.round((completados / ejercicios.length) * 100) : 0;
        document.getElementById('rutina-porcentaje').textContent = completados + '/' + ejercicios.length + ' (' + pct + '%)';
        document.getElementById('rutina-barra').style.width = pct + '%';
    }

    document.addEventListener('DOMContentLoaded', function () {
        var fechaInput = document.getElementById('prog-fecha');
        if (fechaInput) fechaInput.valueAsDate = new Date();

        var form = document.getElementById('form-progreso');
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                var fecha = document.getElementById('prog-fecha').value;
                var peso = parseFloat(document.getElementById('prog-peso').value);
                var alturaCm = parseFloat(document.getElementById('prog-altura').value);
                if (!fecha || peso <= 0 || alturaCm <= 0) return;

                var alturaM = alturaCm / 100;
                var imc = parseFloat((peso / (alturaM * alturaM)).toFixed(1));
                var lista = cargarHistorial();
                lista.push({ id: Date.now(), fecha: fecha, peso: peso, altura: alturaCm, imc: imc });
                lista.sort(function (a, b) { return new Date(a.fecha) - new Date(b.fecha); });
                guardarHistorial(lista);

                document.getElementById('prog-peso').value = '';
                renderizarTabla();
            });
        }

        var selectObj = document.getElementById('rutina-objetivo');
        if (selectObj) selectObj.addEventListener('change', renderizarRutina);

        renderizarTabla();
        renderizarRutina();
    });
})();