// The football pitch at the top of the home page. It shows one made-up moment
// in the two forms our paper compares: video pixels and player positions.
(() => {
    const canvas = document.getElementById('pitch');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const W = 105, H = 68; // pitch size in metres
    const BLUE = '#6aa8ff', AMBER = '#f2b06a';

    // [x, y] in metres. The keeper is first, then defence to attack.
    const teams = [
        {
            colour: BLUE,
            players: [[7, 34], [27, 10], [23, 26], [24, 43], [30, 59], [42, 22], [40, 37], [47, 51], [63, 14], [66, 36], [60, 56]],
            edges: [[0, 2], [0, 3], [1, 2], [2, 3], [3, 4], [1, 5], [2, 5], [2, 6], [3, 6], [3, 7], [4, 7], [5, 6], [6, 7], [5, 8], [6, 9], [7, 10], [8, 9], [9, 10]]
        },
        {
            colour: AMBER,
            players: [[98, 34], [79, 13], [82, 28], [81, 42], [76, 58], [70, 21], [71, 46], [57, 28], [54, 44], [50, 12], [37, 30]],
            edges: [[0, 2], [0, 3], [1, 2], [2, 3], [3, 4], [1, 5], [2, 5], [3, 6], [4, 6], [5, 7], [6, 8], [7, 8], [5, 9], [7, 9], [7, 10], [8, 10]]
        }
    ];

    const drawPitch = (c, line) => {
        c.strokeStyle = line;
        c.lineWidth = 0.35;
        c.strokeRect(2, 2, W - 4, H - 4);
        c.beginPath();
        c.moveTo(W / 2, 2);
        c.lineTo(W / 2, H - 2);
        c.stroke();
        c.beginPath();
        c.arc(W / 2, H / 2, 9.15, 0, Math.PI * 2);
        c.stroke();
        c.strokeRect(2, H / 2 - 20.2, 16.5, 40.3);
        c.strokeRect(W - 18.5, H / 2 - 20.2, 16.5, 40.3);
        c.strokeRect(2, H / 2 - 9.2, 5.5, 18.3);
        c.strokeRect(W - 7.5, H / 2 - 9.2, 5.5, 18.3);
    };

    // Each player drifts a little, out of step with the others.
    const place = ([x, y], i, team, t) => [
        x + Math.sin(t * 0.5 + i * 1.7 + team * 3) * 1.3,
        y + Math.cos(t * 0.4 + i * 2.3 + team) * 1.3
    ];

    const drawPositions = (c, t) => {
        c.fillStyle = '#10151b';
        c.fillRect(0, 0, W, H);
        drawPitch(c, '#2c3642');
        teams.forEach((team, n) => {
            const at = team.players.map((p, i) => place(p, i, n, t));
            c.strokeStyle = team.colour;
            c.globalAlpha = 0.5;
            c.lineWidth = 0.4;
            team.edges.forEach(([a, b]) => {
                c.beginPath();
                c.moveTo(...at[a]);
                c.lineTo(...at[b]);
                c.stroke();
            });
            c.globalAlpha = 1;
            c.fillStyle = team.colour;
            at.forEach(([x, y]) => {
                c.beginPath();
                c.arc(x, y, 1.5, 0, Math.PI * 2);
                c.fill();
            });
        });
    };

    // The same scene as a camera would see it, drawn small and scaled up.
    const small = document.createElement('canvas');
    small.width = 84;
    small.height = 54;
    const sctx = small.getContext('2d');

    const drawPixels = (c, t) => {
        sctx.setTransform(small.width / W, 0, 0, small.height / H, 0, 0);
        for (let i = 0; i < 10; i++) {
            sctx.fillStyle = i % 2 ? '#2c5a35' : '#33663c';
            sctx.fillRect(i * W / 10, 0, W / 10 + 1, H);
        }
        drawPitch(sctx, '#9dbba2');
        teams.forEach((team, n) => {
            team.players.forEach((p, i) => {
                const [x, y] = place(p, i, n, t);
                sctx.fillStyle = '#e0b48c';
                sctx.fillRect(x - 0.8, y - 3.2, 1.6, 1.5);
                sctx.fillStyle = team.colour;
                sctx.fillRect(x - 1.3, y - 1.8, 2.6, 2.7);
                sctx.fillStyle = '#1a2230';
                sctx.fillRect(x - 1, y + 0.9, 2, 1.7);
            });
        });
        c.imageSmoothingEnabled = false;
        c.drawImage(small, 0, 0, W, H);
    };

    let mode = 'positions';
    let visible = true;
    let frame = 0;
    let last = 0;
    const still = matchMedia('(prefers-reduced-motion: reduce)');

    const draw = (ms) => {
        const width = canvas.clientWidth * Math.min(devicePixelRatio || 1, 2);
        if (width === 0) return;
        if (canvas.width !== Math.round(width)) {
            canvas.width = Math.round(width);
            canvas.height = Math.round(width * H / W);
        }
        ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
        (mode === 'pixels' ? drawPixels : drawPositions)(ctx, ms / 1000);
    };

    const loop = (ms) => {
        if (ms - last > 40) {
            last = ms;
            draw(ms);
        }
        frame = requestAnimationFrame(loop);
    };

    const update = () => {
        cancelAnimationFrame(frame);
        draw(last);
        if (visible && !still.matches) frame = requestAnimationFrame(loop);
    };

    const buttons = document.querySelectorAll('[data-view]');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            mode = button.dataset.view;
            buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
            update();
        });
    });

    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
    }).observe(canvas);
    addEventListener('resize', () => draw(last));
    still.addEventListener('change', update);
    update();
})();
