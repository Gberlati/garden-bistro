import { redirect } from "next/navigation";
import {
  BellRing,
  CalendarClock,
  Eye,
  ImagePlus,
  LogOut,
  MessageCircle,
  Save,
  Settings,
  Store
} from "lucide-react";
import { SubmitButton } from "@/app/_components/submit-button";
import { saveGardenContent } from "@/app/admin/actions";
import { signOut } from "@/app/login/actions";
import { getGardenContent } from "@/lib/content";
import { hasSupabaseEnv } from "@/lib/env";
import { moneyBRL, timeRange } from "@/lib/format";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function errorMessage(error: string | string[] | undefined) {
  if (error === "permission") return "Usuário sem permissão de edição.";
  if (error === "upload") return "A foto não pôde ser enviada.";
  if (error === "save") return "Não foi possível salvar. Revise permissões e tente novamente.";
  return "";
}

export default async function AdminPage({
  searchParams
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  if (!hasSupabaseEnv()) {
    return (
      <main className="admin-shell setup-admin" id="main-content" tabIndex={-1}>
        <section className="panel setup-panel" aria-labelledby="admin-setup-title">
          <img src="/assets/images/garden-logo.jpg" alt="" />
          <p className="eyebrow">Backoffice Garden</p>
          <h1 id="admin-setup-title">Pronto para conectar</h1>
          <p>
            A interface de gestão está criada. Falta conectar o projeto do cliente
            a Supabase para habilitar login, banco e upload de fotos.
          </p>
          <div className="setup-note">
            <Settings aria-hidden="true" />
            <span>Depois de configurar as variáveis, José entra por <code>/admin</code>.</span>
          </div>
        </section>
      </main>
    );
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login");

  const content = await getGardenContent({ admin: true });
  const { settings, dailyMenu, operation } = content;
  const message = errorMessage(params.error);

  return (
    <main className="admin-shell" id="main-content" tabIndex={-1}>
      <header className="admin-topbar">
        <a className="brand" href="/" target="_blank" rel="noopener noreferrer">
          <img src="/assets/images/garden-logo.jpg" alt="" />
          <span>Garden Admin</span>
          <span className="sr-only"> (abre em uma nova guia)</span>
        </a>
        <div className="admin-actions">
          <a
            className="icon-link"
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver site (abre em uma nova guia)"
          >
            <Eye aria-hidden="true" />
          </a>
          <form action={signOut}>
            <button className="icon-button" type="submit" aria-label="Sair">
              <LogOut aria-hidden="true" />
            </button>
          </form>
        </div>
      </header>

      <form action={saveGardenContent} className="admin-grid" aria-label="Editor de conteúdo do Garden">
        <input type="hidden" name="brandName" value={settings.brandName} />
        <input type="hidden" name="shortName" value={settings.shortName} />
        <input type="hidden" name="mapsUrl" value={settings.mapsUrl} />
        <input type="hidden" name="googleMapsEmbed" value={settings.googleMapsEmbed} />
        <input type="hidden" name="seoTitle" value={settings.seoTitle} />
        <input type="hidden" name="seoDescription" value={settings.seoDescription} />
        <input type="hidden" name="existingImageUrl" value={dailyMenu.imageUrl} />

        <section className="panel today-panel" aria-labelledby="today-title">
          <div>
            <p className="eyebrow">Hoje</p>
            <h1 id="today-title">Almoço do dia</h1>
            <p className="muted">
              Edite em português. Inglês fica desativado nesta etapa.
            </p>
          </div>

          <fieldset className="status-control">
            <legend>Funcionamento</legend>
            <label>
              <input
                type="radio"
                name="operationStatus"
                value="open"
                defaultChecked={operation.status === "open"}
              />
              <span>Aberto</span>
            </label>
            <label>
              <input
                type="radio"
                name="operationStatus"
                value="closed"
                defaultChecked={operation.status === "closed"}
              />
              <span>Fechado</span>
            </label>
            <label>
              <input
                type="radio"
                name="operationStatus"
                value="consult"
                defaultChecked={operation.status === "consult"}
              />
              <span>Consultar</span>
            </label>
          </fieldset>

          <div className="today-summary">
            <div>
              <span>Prato</span>
              <strong>{dailyMenu.title}</strong>
            </div>
            <div>
              <span>Valor</span>
              <strong>
                {moneyBRL(dailyMenu.price)} · {moneyBRL(dailyMenu.lemonadePrice)}
              </strong>
            </div>
            <div>
              <span>Horário</span>
              <strong>{timeRange(dailyMenu.serviceStart, dailyMenu.serviceEnd)}</strong>
            </div>
          </div>

          {params.saved ? (
            <p className="form-success" role="status" aria-live="polite">
              Conteúdo publicado.
            </p>
          ) : null}
          {message ? (
            <p className="form-error" role="alert">
              {message}
            </p>
          ) : null}
        </section>

        <section className="panel editor-panel" aria-labelledby="public-content-title">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Prato</p>
              <h2 id="public-content-title">Conteúdo público</h2>
            </div>
            <CalendarClock aria-hidden="true" />
          </div>

          <div className="field-grid two">
            <label>
              <span>Data</span>
              <input name="serviceDate" type="date" defaultValue={dailyMenu.serviceDate} required />
            </label>
            <label>
              <span>Publicação</span>
              <select name="publicationStatus" defaultValue={dailyMenu.publicationStatus}>
                <option value="published">Publicado</option>
                <option value="draft">Rascunho</option>
                <option value="soldout">Esgotado</option>
              </select>
            </label>
          </div>

          <label>
            <span>Título</span>
            <input name="title" defaultValue={dailyMenu.title} required />
          </label>

          <label>
            <span>Descrição do prato</span>
            <textarea name="description" rows={8} defaultValue={dailyMenu.description} required />
          </label>

          <label className="upload-field">
            <span>
              <ImagePlus aria-hidden="true" />
              Foto opcional
            </span>
            <input name="image" type="file" accept="image/*" />
          </label>

          <div className="field-grid two">
            <label>
              <span>Almoço</span>
              <input name="price" type="number" min="0" defaultValue={dailyMenu.price} />
            </label>
            <label>
              <span>Com limonada</span>
              <input
                name="lemonadePrice"
                type="number"
                min="0"
                defaultValue={dailyMenu.lemonadePrice}
              />
            </label>
          </div>

          <div className="field-grid two">
            <label>
              <span>Início</span>
              <input name="serviceStart" type="time" defaultValue={dailyMenu.serviceStart} />
            </label>
            <label>
              <span>Fim</span>
              <input name="serviceEnd" type="time" defaultValue={dailyMenu.serviceEnd} />
            </label>
          </div>

          <label>
            <span>Entrega</span>
            <select name="deliveryStatus" defaultValue={dailyMenu.deliveryStatus}>
              <option value="consult">Consultar pelo WhatsApp</option>
              <option value="available">Disponível</option>
              <option value="unavailable">Indisponível</option>
            </select>
          </label>
        </section>

        <aside className="panel preview-panel" aria-labelledby="preview-title">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Preview</p>
              <h2 id="preview-title">Como aparece no site</h2>
            </div>
            <Eye aria-hidden="true" />
          </div>
          {dailyMenu.imageUrl ? (
            <img className="preview-photo" src={dailyMenu.imageUrl} alt={dailyMenu.imageAlt} />
          ) : null}
          <div className="site-preview">
            <span>{dailyMenu.publicationStatus}</span>
            <h3>{dailyMenu.title}</h3>
            <p>{dailyMenu.description}</p>
            <strong>{moneyBRL(dailyMenu.price)}</strong>
          </div>
        </aside>

        <section className="panel editor-panel" aria-labelledby="operation-title">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Aviso</p>
              <h2 id="operation-title">Operação e contato</h2>
            </div>
            <BellRing aria-hidden="true" />
          </div>

          <div className="field-grid two">
            <label>
              <span>Tipo de aviso</span>
              <select name="noticeType" defaultValue={operation.noticeType}>
                <option value="normal">Normal</option>
                <option value="closed">Fechado</option>
                <option value="special">Especial</option>
              </select>
            </label>
            <label className="check-field">
              <input
                name="noticePublic"
                type="checkbox"
                defaultChecked={operation.noticePublic}
              />
              <span>Mostrar no site</span>
            </label>
          </div>

          <label>
            <span>Texto do aviso</span>
            <textarea name="noticeText" rows={4} defaultValue={operation.noticeText} />
          </label>

          <div className="field-grid two">
            <label>
              <span>WhatsApp</span>
              <input name="whatsappPhone" defaultValue={settings.whatsappPhone} />
            </label>
            <label>
              <span>Instagram</span>
              <input name="instagramHandle" defaultValue={settings.instagramHandle} />
            </label>
          </div>

          <label>
            <span>Endereço</span>
            <input name="address" defaultValue={settings.address} />
          </label>

          <label>
            <span>Horário regular</span>
            <input name="regularHours" defaultValue={settings.regularHours} />
          </label>
        </section>

        <aside className="panel helper-panel" aria-labelledby="daily-use-title">
          <Store aria-hidden="true" />
          <h2 id="daily-use-title">Uso diário</h2>
          <p>
            Marque aberto ou fechado, edite o prato e publique. A foto pode ser
            enviada do celular quando tiver imagem boa do prato.
          </p>
          <div className="whatsapp-preview">
            <MessageCircle aria-hidden="true" />
            <span>Mensagem base</span>
            <p>
              Olá, Garden! Quero reservar o almoço de hoje. Vi no site:{" "}
              {dailyMenu.title}.
            </p>
          </div>
        </aside>

        <div className="admin-savebar">
          <SubmitButton className="button primary full" pendingLabel="Salvando...">
            <Save aria-hidden="true" />
            Salvar e publicar
          </SubmitButton>
        </div>
      </form>
    </main>
  );
}
