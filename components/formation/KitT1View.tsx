"use client";

import type { ReactNode } from "react";
import {
  KIT_AIGUILLAGE,
  KIT_ATTENTION,
  KIT_BREF,
  KIT_CONNECTEURS,
  KIT_EXPRESSIONS,
  KIT_FORMULES,
  KIT_GROUPE,
  KIT_IDIOMES,
  KIT_MARQUEURS,
  KIT_MODELES,
  KIT_NOTATION,
  KIT_PIEGES,
  KIT_PLAN,
  KIT_REGISTRES,
  KIT_REGLE_REGISTRE,
  KIT_RELECTURE,
  KIT_REPERES,
  KIT_SEANCE,
  KIT_TEMPLATES,
  KIT_TROIS_CONNECTEURS,
  KIT_VERBES,
  type KitTemplate,
} from "@/lib/kitT1";

/** Texte d'un template : une ligne par paragraphe. */
export function TemplateText({ t }: { t: KitTemplate }) {
  return (
    <div className="flex flex-col gap-2">
      {t.versions.map((v) => (
        <div key={v.nom ?? "v"} className="rounded-xl bg-surface-2 px-3 py-2.5">
          {v.nom && <p className="text-[11.5px] font-semibold text-muted">{v.nom}</p>}
          <p className="mt-0.5 text-[13.5px] leading-relaxed whitespace-pre-line">{v.texte}</p>
        </div>
      ))}
      <p className="text-[12.5px]">
        <span className="font-semibold">Marqueurs C2 : </span>
        {t.marqueurs}
      </p>
    </div>
  );
}

function Part({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="border-t border-line first:border-t-0">
      <summary className="cursor-pointer py-2.5 text-[14px] font-bold">{title}</summary>
      <div className="flex flex-col gap-2 pb-3 text-[13.5px] leading-snug">{children}</div>
    </details>
  );
}

/** Lignes d'un tableau du kit, en cartes empilées pour rester lisibles sur téléphone. */
function Rows({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {rows.map((r) => (
        <li key={r[0]} className="rounded-xl bg-surface-2 px-3 py-2">
          <p className="font-semibold">{r[0]}</p>
          {r.slice(1).map((c, i) => (
            <p key={i} className="mt-0.5 text-[13px]">
              <span className="text-muted">{head[i + 1]} : </span>
              {c}
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}

/** Kit C2 complet de la tâche 1, dans l'onglet Sujets. */
export function KitT1View() {
  return (
    <section className="card px-4 py-2 sm:px-5">
      <h3 className="pt-2 text-[15px] font-bold">Kit C2 du message</h3>
      <p className="pb-2 text-[13px] text-muted">{KIT_BREF}</p>
      <Part title="Ce que le correcteur note, dans l'ordre" open>
        <ol className="flex list-decimal flex-col gap-1 pl-5">
          {KIT_NOTATION.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </Part>
      <Part title="Les 4 marqueurs C2 d'un message">
        <Rows head={["Marqueur", "Ce que c'est", "Exemple"]} rows={KIT_MARQUEURS} />
        <p className="rounded-lg bg-opt-bg px-3 py-2 text-[12.5px] text-opt">{KIT_ATTENTION}</p>
      </Part>
      <Part title="Les trois registres">
        <p>{KIT_REGLE_REGISTRE}</p>
        <Rows head={["", "Amical", "Semi-formel", "Formel"]} rows={KIT_REGISTRES} />
        <p className="font-semibold">Formules finales formelles</p>
        <ul className="flex flex-col gap-1">
          {KIT_FORMULES.map((x) => (
            <li key={x}>• {x}</li>
          ))}
        </ul>
        <p className="rounded-lg bg-opt-bg px-3 py-2 text-[12.5px] text-opt">
          <span className="font-semibold">Le cas piège, un groupe : </span>
          {KIT_GROUPE}
        </p>
      </Part>
      <Part title="Connecteurs C2 (4 à 6 par message)">
        <Rows head={["", "Amical", "Semi-formel et formel"]} rows={KIT_CONNECTEURS} />
        <p className="font-semibold">Trois connecteurs qui signent un C2</p>
        <ol className="flex list-decimal flex-col gap-1 pl-5">
          {KIT_TROIS_CONNECTEURS.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </Part>
      <Part title="Aiguillage en 10 secondes">
        <Rows head={["La consigne dit", "Type", "Registre habituel"]} rows={KIT_AIGUILLAGE} />
      </Part>
      <Part title="Les 12 templates">
        {KIT_TEMPLATES.map((t) => (
          <details key={t.n} className="rounded-xl border border-line px-3">
            <summary className="cursor-pointer py-2 font-semibold">
              {t.n}. {t.titre} <span className="font-normal text-muted">· {t.registre}</span>
            </summary>
            <div className="pb-3">
              <TemplateText t={t} />
            </div>
          </details>
        ))}
      </Part>
      <Part title="Banque d'expressions : du B2 au C2">
        <Rows head={["Acte", "B2 à dépasser", "C2 amical", "C2 formel"]} rows={KIT_EXPRESSIONS} />
        <p>
          <span className="font-semibold">Expressions idiomatiques sûres. </span>
          {KIT_IDIOMES}
        </p>
        <Rows head={["Au lieu de", "Écrivez"]} rows={KIT_VERBES} />
      </Part>
      <Part title="Les pièges qui font perdre des points">
        <Rows head={["Piège", "Dans vos copies", "Correction", "Réflexe"]} rows={KIT_PIEGES} />
        <p className="font-semibold">La relecture en 2 minutes, dans cet ordre</p>
        <ol className="flex list-decimal flex-col gap-1 pl-5">
          {KIT_RELECTURE.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </Part>
      <Part title="Trois copies modèles commentées">
        {KIT_MODELES.map((m) => (
          <div key={m.titre} className="flex flex-col gap-1.5">
            <p className="font-semibold">{m.titre}</p>
            <p className="text-muted">Consigne : {m.consigne}</p>
            <p className="rounded-xl bg-surface-2 px-3 py-2.5 leading-relaxed whitespace-pre-line">{m.texte}</p>
            <p className="text-[12.5px]">
              <span className="font-semibold">Pourquoi C2 : </span>
              {m.pourquoi}
            </p>
          </div>
        ))}
      </Part>
      <Part title="Plan d'entraînement et repères">
        <p>{KIT_SEANCE}</p>
        <p className="text-[12.5px] text-muted">
          Dans le programme : 1er tour (semaine du 07/12) amical, 2e tour (semaine du 01/02) formel ; les séances 1 à 5
          suivent les jours du lundi au vendredi ci-dessous.
        </p>
        <ul className="flex flex-col gap-1">
          {KIT_PLAN.map((p, i) => (
            <li key={i} className={i === 7 ? "mt-2" : ""}>
              <span className="font-semibold">
                {i < 7 ? "Tour 1" : "Tour 2"} · {p.jour} · {p.template ? `${p.template}. ` : ""}
                {p.label} :{" "}
              </span>
              {p.sujet}
            </li>
          ))}
        </ul>
        <ul className="mt-1 flex flex-col gap-1">
          {KIT_REPERES.map((x) => (
            <li key={x}>• {x}</li>
          ))}
        </ul>
      </Part>
    </section>
  );
}
