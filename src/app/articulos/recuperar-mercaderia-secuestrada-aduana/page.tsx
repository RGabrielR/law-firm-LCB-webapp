import type { Metadata } from "next";
import Link from "next/link";

import {
  ArticleByline,
  ArticleCta,
  ArticleFaqs,
  RelatedArticles,
  articleBodyClass,
} from "@/components/articles/articleExtras";
import JsonLd from "@/components/seo/jsonLd";
import {
  articleMap,
  createArticleMetadata,
  createArticleSchema,
} from "@/lib/articles";
import {
  type FaqItem,
  createBreadcrumbSchema,
  createFaqSchema,
} from "@/lib/site";

const article = articleMap["recuperar-mercaderia-secuestrada-aduana"];

export const metadata: Metadata = createArticleMetadata(article);

const linkClass =
  "font-semibold text-amber-700 underline underline-offset-4 hover:text-amber-800";

const INFOLEG_CODIGO =
  "https://servicios.infoleg.gob.ar/infolegInternet/anexos/15000-19999/16536";

const faqs: FaqItem[] = [
  {
    question:
      "Me sacaron mercadería traída de Bolivia y no tengo papeles, ¿la puedo recuperar?",
    answer:
      "En general, no. Si es mercadería extranjera para vender y no hay documentación aduanera que pruebe que entró legalmente, el Código Aduanero prevé que se pierda (comiso) y además una multa. Contratar a un abogado no cambia eso. Sí conviene consultar si te notificaron un sumario, si hay una causa penal o si te secuestraron el vehículo.",
  },
  {
    question: "¿Sirve la factura o el recibo de la compra hecha en Bolivia?",
    answer:
      "No alcanza. Prueba que la compraste, pero no que ingresó legalmente a la Argentina. El artículo 987 del Código Aduanero solo admite la documentación aduanera de la importación.",
  },
  {
    question: "¿Puedo pagar los impuestos ahora y que me la devuelvan?",
    answer:
      "Si la mercadería entró por un paso no habilitado, estaba oculta o se tenía para vender sin papeles de importación, pagar después no la regulariza. Distinto es el caso del viajero que la llevaba como equipaje por un paso habilitado: ahí la sanción principal suele ser una multa.",
  },
  {
    question: "Si era poca cantidad, ¿igual la pierdo?",
    answer:
      "Sí. Que sea poca puede hacer que el caso se trate como infracción y no como delito, pero el contrabando menor también se sanciona con la pérdida de la mercadería y una multa de 2 a 10 veces su valor en plaza.",
  },
  {
    question: "Tener hojas de coca es legal, ¿por qué me las secuestraron?",
    answer:
      "La Ley 23.737 no considera tenencia de estupefacientes tener hojas de coca en estado natural para coquear o para infusión. Eso no autoriza a ingresarlas desde Bolivia sin control aduanero: las cargas suelen terminar en causas por contrabando.",
  },
  {
    question: "¿Y si no puedo pagar un abogado?",
    answer:
      "Si te imputan un delito tenés derecho a un defensor oficial gratuito. Pedilo en la fiscalía o el juzgado federal que figura en el acta, o en la Defensoría Pública Oficial.",
  },
];

export default function RecuperarMercaderiaSecuestradaPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-20">
      <JsonLd data={createArticleSchema(article)} />
      <JsonLd
        data={createBreadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Artículos", path: "/articulos" },
          {
            name: "Recuperar mercadería secuestrada",
            path: `/articulos/${article.slug}`,
          },
        ])}
      />
      <JsonLd data={createFaqSchema(faqs)} />

      <article>
        <Link
          href="/articulos"
          className="text-sm font-semibold text-amber-600 hover:text-amber-700"
        >
          ← Volver a artículos
        </Link>

        <span className="mt-8 block text-xs font-semibold uppercase tracking-wider text-amber-600">
          {article.category}
        </span>

        <h1 className="mt-4 text-4xl font-black leading-tight text-slate-950 md:text-5xl">
          {article.title}
        </h1>

        <ArticleByline article={article} />

        <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-6 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">
            Respuesta corta
          </p>
          <p className="mt-3 text-lg leading-8 text-slate-800">
            <strong>
              Si la mercadería es extranjera, era para vender y no tenés los
              papeles de importación, en general no se puede recuperar.
            </strong>{" "}
            Se pierde y además corresponde una multa. Un abogado no puede
            cambiar eso, y una factura de compra hecha en Bolivia tampoco.
          </p>
          <p className="mt-3 text-lg leading-8 text-slate-800">
            Hay posibilidades si existe un despacho de importación, si la
            mercadería es argentina, si la llevabas como equipaje por un paso
            habilitado o si el procedimiento se hizo mal.
          </p>
        </div>

        <div className={articleBodyClass}>
          <h2>¿Se puede recuperar? Buscá tu caso</h2>

          <h3>La traje de Bolivia para vender y no tengo ningún papel</h3>
          <p>
            <strong>En general, no se recupera.</strong> Da lo mismo que la
            hayan encontrado en el paso, en la ruta, en un colectivo o en un
            depósito. El artículo 987 del Código Aduanero sanciona a quien tiene
            mercadería extranjera con fines comerciales y no prueba que entró
            legalmente: pierde la mercadería y paga una multa de 1 a 5 veces su
            valor en plaza.
          </p>

          <h3>Tengo la factura o el recibo de Bolivia</h3>
          <p>
            <strong>No alcanza.</strong> Ese papel prueba que la compraste, no
            que ingresó legalmente. La ley dice que solo se admite la
            documentación aduanera de la importación.
          </p>

          <h3>La compré en la Argentina, con factura</h3>
          <p>
            <strong>Puede haber una defensa.</strong> Si el producto es
            extranjero, la factura del comercio sola no alcanza: hay que
            pedirle al vendedor los datos del <strong>despacho de
            importación</strong> con el que entró esa mercadería. Si el vendedor
            los tiene, vale la pena consultar.
          </p>

          <h3>La mercadería es argentina, pero la llevaba sin factura</h3>
          <p>
            <strong>Es posible recuperarla.</strong> No es contrabando de
            importación, sino un problema fiscal: la Ley 11.683 (artículo 40)
            sanciona transportar mercadería comercial sin respaldo documental y
            permite secuestrarla. Hay una audiencia para presentar las pruebas
            y, si se ordena el decomiso, solo <strong>3 días</strong> para
            apelar. Si estabas por sacarla del país sin declararla, el caso
            vuelve a ser aduanero.
          </p>

          <h3>Eran compras personales y pasé por el puente habilitado</h3>
          <p>
            <strong>Depende de la cantidad y de si la declaraste.</strong> El
            equipaje es para uso personal o regalos. Por vía terrestre, la
            franquicia informada por{" "}
            <a
              href="https://www.arca.gob.ar/viajeros/ayuda/franquicia.asp"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              ARCA
            </a>{" "}
            es de USD 300 por mes, y por lo que la supera se paga el 50%. Si te
            excediste o no declaraste, los artículos 977 y 978 prevén una multa;
            la mercadería se pierde si su importación está prohibida. Si por la
            cantidad parece para vender, deja de ser equipaje.
          </p>

          <h3>Pasé por un lugar no habilitado o la llevaba escondida</h3>
          <p>
            <strong>No se recupera, y puede ser delito.</strong> Pasar
            mercadería por lugares no habilitados u ocultarla al control es
            contrabando (artículo 864), con pena de 2 a 8 años de prisión.
            También se castiga el intento. Acá lo urgente no es la mercadería:
            es tu defensa.
          </p>

          <h2>Qué multa me pueden poner</h2>
          <p>
            Además de perder la mercadería, la multa se calcula sobre su valor
            en plaza, que fija la Aduana. Por ejemplo, para mercadería valuada
            en $300.000:
          </p>
          <ul>
            <li>
              <strong>Tenencia sin justificar</strong> (artículo 987): de 1 a 5
              veces el valor, es decir, de $300.000 a $1.500.000.
            </li>
            <li>
              <strong>Contrabando menor</strong> (artículo 947): de 2 a 10
              veces, es decir, de $600.000 a $3.000.000.
            </li>
          </ul>
          <p>
            En los casos de tenencia sin justificar, si pagás el mínimo de la
            multa y dejás la mercadería a favor del Estado antes de que venza el
            plazo de defensa, el caso se cierra y no queda registrado como
            antecedente (artículos 931 y 932). Esta salida no existe para el
            contrabando menor (artículo 933).
          </p>

          <h2>Cuándo es una infracción y cuándo es un delito</h2>
          <p>
            Depende, sobre todo, del valor de la mercadería. El artículo 947
            habla de menos de <strong>$500.000</strong> ($160.000 si es tabaco),
            un monto fijado en 2017. El artículo 953 prevé actualizarlo todos los
            años, pero los tribunales no coinciden en si esa regla sigue
            funcionando: la{" "}
            <a
              href="https://www.mpf.gob.ar/procelac-ufitco/files/2023/11/CFCP-Sala-IV-18-08-2022-Art.-947-y-la-indexaci%C3%B3n.pdf"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              Cámara Federal de Casación, en un fallo de 2022
            </a>
            , mantuvo el monto original, y otros jueces después aplicaron montos
            actualizados mucho más altos. Si tenés una causa penal, este punto
            puede ser clave para tu defensa.
          </p>
          <p>
            Aunque el valor sea bajo, es delito si la mercadería era parte de una
            carga mayor que supera el límite, o si ya tenés una condena firme por
            contrabando, incluso menor (artículo 949). Repartir la carga entre
            varias personas no protege a nadie: si intervienen tres o más, la
            pena del contrabando sube a entre 4 y 10 años (artículo 865).
          </p>

          <h2>Qué hacer si te secuestraron mercadería</h2>
          <ol>
            <li>
              <strong>Pedí copia del acta</strong> o anotá el número, la fecha,
              la fuerza que intervino y qué aduana, fiscalía o juzgado quedó a
              cargo.
            </li>
            <li>
              <strong>Leé antes de firmar.</strong> Revisá que figure todo lo que
              te sacaron. Si te acusan de un delito, tenés derecho a no declarar
              hasta hablar con un abogado.
            </li>
            <li>
              <strong>Buscá el papel que importa</strong>: el despacho de
              importación si es extranjera; la factura y el remito si es
              argentina.
            </li>
            <li>
              <strong>Consultá el estado del expediente</strong> en la aduana que
              figura en el acta. Para preguntar en qué está no necesitás abogado.
            </li>
            <li>
              <strong>No consigas papeles después.</strong> Una factura o un
              despacho falso te suma un problema penal más grave que el que
              tenías.
            </li>
            <li>
              <strong>No le pagues a quien te prometa sacarla.</strong> Ningún
              gestor puede garantizar la devolución.
            </li>
          </ol>

          <h2>Los plazos que no podés dejar pasar</h2>
          <ul>
            <li>
              <strong>10 días hábiles</strong> para defenderte y ofrecer pruebas
              desde que la Aduana te notifica la vista del sumario (artículo
              1101). Si no te presentás, el caso sigue sin vos.
            </li>
            <li>
              <strong>15 días hábiles</strong> para apelar la resolución que te
              condena (artículo 1133).
            </li>
            <li>
              <strong>25 días hábiles</strong> tiene la Aduana, desde el
              secuestro, para abrir el sumario o levantar la medida. Si no lo
              hizo, se puede pedir que la levante (artículos 1087 y 1088). La
              investigación puede seguir igual.
            </li>
          </ul>

          <h2>¿Necesito una abogada?</h2>
          <h3>Probablemente no, si</h3>
          <ul>
            <li>
              solo querés recuperar mercadería extranjera para vender y no tenés
              ningún documento de importación;
            </li>
            <li>
              solo tenés la factura o el recibo de la compra en Bolivia;
            </li>
            <li>
              no te notificaron nada y querés saber en qué está el expediente:
              eso lo informa la aduana.
            </li>
          </ul>
          <h3>Sí, y cuanto antes, si</h3>
          <ul>
            <li>
              tenés el despacho de importación o el vendedor te lo puede dar;
            </li>
            <li>la mercadería es argentina y podés probar de dónde salió;</li>
            <li>te llegó una vista, una multa o una resolución;</li>
            <li>
              hay una causa penal, te citaron a declarar o hubo un detenido;
            </li>
            <li>
              te secuestraron el <strong>vehículo</strong>, sobre todo si es de
              otra persona que no sabía para qué se usaba (artículo 876);
            </li>
            <li>
              era equipaje personal o el acta no refleja lo que pasó.
            </li>
          </ul>

          <h2>Cómo traer mercadería de Bolivia legalmente</h2>
          <p>
            Para vender, hay que hacer una importación: inscribirse, trabajar con
            un despachante de aduana, pagar los tributos y guardar el despacho.
            Lo explicamos en la{" "}
            <Link
              href="/articulos/abogados-comercio-exterior-aduana-jujuy"
              className={linkClass}
            >
              guía de comercio exterior y aduana en Jujuy
            </Link>
            . El tráfico vecinal fronterizo entre La Quiaca y Villazón no sirve
            para esto: el Código excluye su uso con fines comerciales (artículo
            579). Sus reglas cambiaron en octubre de 2026, así que confirmá en la
            aduana qué se puede pasar.
          </p>
          <p>
            Si tu consulta es sobre el ingreso o la residencia de una persona, y
            no sobre mercadería, mirá la{" "}
            <Link
              href="/articulos/migracion-extranjeros-jujuy"
              className={linkClass}
            >
              guía de migraciones en Jujuy
            </Link>
            .
          </p>

          <h2>Las leyes que se aplican</h2>
          <ul>
            <li>
              <a
                href={`${INFOLEG_CODIGO}/Ley22415_S12_TituloI.htm`}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                Código Aduanero, delitos
              </a>
              : artículos 863 a 865 y 871 a 876 (contrabando, intento y penas).
            </li>
            <li>
              <a
                href={`${INFOLEG_CODIGO}/Ley22415_S12_TituloII.htm`}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                Código Aduanero, infracciones
              </a>
              : artículos 931 a 933, 947 a 953 (contrabando menor), 977 y 978
              (equipaje) y 987 (tenencia sin justificar).
            </li>
            <li>
              <a
                href={`${INFOLEG_CODIGO}/Ley22415_S14_TituloII.htm`}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                Código Aduanero, procedimientos
              </a>
              : artículos 1087, 1088 y 1101 (sumario y defensa), y{" "}
              <a
                href={`${INFOLEG_CODIGO}/Ley22415_S14_TituloIII.htm`}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                artículo 1133
              </a>{" "}
              (apelación).
            </li>
            <li>
              <a
                href="https://servicios.infoleg.gob.ar/infolegInternet/anexos/15000-19999/18771/texact.htm"
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                Ley 11.683
              </a>
              : artículos 40, 41 y 78 (mercadería sin factura).
            </li>
          </ul>
        </div>

        <ArticleFaqs faqs={faqs} />

        <ArticleCta
          title="¿Tenés papeles de importación, una notificación o una causa penal?"
          text="En esos casos sí podemos ayudarte. Mandá por WhatsApp una foto del acta, los papeles de la mercadería y la notificación, con la fecha en que la recibiste. Si no tenés ningún documento de importación y solo querés recuperar la mercadería, la respuesta es la de esta guía: en general no se puede."
        />

        <RelatedArticles
          slugs={[
            "abogados-comercio-exterior-aduana-jujuy",
            "migracion-extranjeros-jujuy",
            "tramites-administrativos-tributarios-jujuy",
          ]}
        />
      </article>
    </main>
  );
}
