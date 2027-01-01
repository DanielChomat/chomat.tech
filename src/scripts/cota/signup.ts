import { getSource } from "./source.ts";

const encodeForm = (form: HTMLFormElement): URLSearchParams => {
    const body = new URLSearchParams();
    for (const [key, value] of new FormData(form)) {
        if (typeof value === "string") body.append(key, value);
    }
    return body;
};

const enhance = (form: HTMLFormElement): void => {
    const source = form.querySelector<HTMLInputElement>('input[name="source"]');
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const email = form.querySelector<HTMLInputElement>('input[type="email"]');
    const status = form.querySelector<HTMLElement>("[data-status]");
    const fields = form.querySelector<HTMLElement>("[data-fields]");
    if (!source || !button || !email || !status || !fields) return;

    source.value = getSource(location.search);

    const clearResult = (): void => {
        delete status.dataset.state;
        status.textContent = "";
    };

    const showResult = (ok: boolean): void => {
        status.dataset.state = ok ? "success" : "error";
        status.textContent = (ok ? status.dataset.success : status.dataset.error) ?? "";
        if (!ok) return;
        // Focus first, so it never falls back to <body> when the fields go.
        status.focus();
        fields.hidden = true;
    };

    const submit = async (): Promise<void> => {
        const hadFocus = document.activeElement === button;
        button.disabled = true;
        clearResult();
        let ok = false;
        try {
            const response = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: encodeForm(form).toString(),
            });
            ok = response.ok;
        } catch {
            // Offline or blocked: reported as a failed send below.
        }
        button.disabled = false;
        if (ok) email.value = "";
        // Disabling the button dropped its focus.
        else if (hadFocus) button.focus();
        showResult(ok);
    };

    // A previous result no longer applies once the address is being edited.
    email.addEventListener("input", clearResult);

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        void submit();
    });
};

const form = document.querySelector<HTMLFormElement>('form[name="cota-waitlist"]');
if (form) enhance(form);
