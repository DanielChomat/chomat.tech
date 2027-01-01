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
    if (!source || !button || !email || !status) return;

    source.value = getSource(location.search);

    const showResult = (ok: boolean): void => {
        status.dataset.state = ok ? "success" : "error";
        status.textContent = (ok ? status.dataset.success : status.dataset.error) ?? "";
    };

    const submit = async (): Promise<void> => {
        button.disabled = true;
        status.textContent = "";
        try {
            const response = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: encodeForm(form).toString(),
            });
            if (response.ok) email.value = "";
            showResult(response.ok);
        } catch {
            showResult(false);
        } finally {
            button.disabled = false;
        }
    };

    // A previous result no longer applies once the address is being edited.
    email.addEventListener("input", () => {
        delete status.dataset.state;
        status.textContent = "";
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        void submit();
    });
};

const form = document.querySelector<HTMLFormElement>('form[name="cota-waitlist"]');
if (form) enhance(form);
