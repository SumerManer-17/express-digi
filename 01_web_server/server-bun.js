import {serve} from 'bun';
serve({
    fetch(req) {
        const url = new URL(req.url);
        if (url.pathname === '/') {
            return new Response('Hello World', { status: 200 });
        } else if (url.pathname === '/code') {
            return new Response('About the code', { status: 200 });
        } else {
            return new Response('Page Not Found', { status: 404 });
        }
    },
    port: 3000,
    hostname: '127.0.0.1'
})