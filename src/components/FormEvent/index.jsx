import { TituloForm } from "../TituloForm";
import { CampoForm } from "../CampoForm";
import { CampoInput } from "../CampoInput";
import { Label } from "../Label";
import { Botao } from "../Botao";
import { Lista } from "../Lista";
import "./index.css";

export function FormEvent({ temas, aoSubmeter }) {
  function handle(formData) {
    const novoEvento = {
      capa: formData.get("url"),
      tema: temas.find((tema) => tema.id == formData.get("theme")),
      data: new Date(formData.get("date")),
      titulo: formData.get("name"),
    };

    aoSubmeter(novoEvento);
  }

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        handle(formData);
      }}
    >
      <TituloForm>Preencha para criar um evento:</TituloForm>

      <div className="campos">
        {/* ------------------------------------------------------------------ */}
        <CampoForm>
          <Label>
            <label htmlFor="name">Qual é o nome do evento?</label>
          </Label>

          <CampoInput
            type="text"
            id="name"
            name="name"
            placeholder="Summer dev hits"
            required
          />
        </CampoForm>
        {/* ------------------------------------------------------------------ */}

        <CampoForm>
          <Label>
            <label htmlFor="date">Data do evento</label>
          </Label>

          <CampoInput type="date" id="date" name="date" required />
        </CampoForm>
        {/* ------------------------------------------------------------------ */}
        <CampoForm>
          <Label>
            <label htmlFor="theme">Tema do evento</label>
          </Label>

          <Lista id="theme" name="theme" temas={temas} required></Lista>
        </CampoForm>
        {/* ------------------------------------------------------------------ */}

        <CampoForm>
          <Label>
            <label htmlFor="url">Qual a URL da capa?</label>
          </Label>

          <CampoInput
            type="text"
            id="url"
            name="url"
            placeholder="https://example.com/capa.png"
            required
          />
        </CampoForm>
        {/* ------------------------------------------------------------------ */}

        <div className="acoes">
          <Botao>Criar evento</Botao>
        </div>
      </div>
    </form>
  );
}
