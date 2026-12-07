import { site } from '../data.js';
import Icon from './Icon.jsx';
import Sprite from './Sprite.jsx';

export default function Success() {
    return (
        <>
            <Sprite />

            <main className="thanks">
                <div className="thanks-inner">
                    <div className="thanks-mark">
                        <Icon name="check" />
                    </div>

                    <h1>Messaggio inviato</h1>

                    <p>
                        Grazie: la richiesta è arrivata. Ti rispondo entro 24 ore all'indirizzo che hai indicato.
                    </p>

                    <dl className="panel">
                        <dt>Hai fretta?</dt>
                        <dd>
                            Scrivimi direttamente su WhatsApp: <strong>{site.phoneLabel}</strong>
                        </dd>
                        <dt>Cosa succede ora</dt>
                        <dd>Leggo la richiesta, preparo una proposta e ti rispondo con tempi e preventivo.</dd>
                    </dl>

                    <div className="thanks-actions">
                        <a className="btn btn-solid" href="index.html">
                            <Icon name="arrow-left" />
                            Torna al sito
                        </a>
                        <a
                            className="btn btn-ghost"
                            href={site.whatsappUrl('Ciao! Ho appena inviato una richiesta')}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Icon name="whatsapp" />
                            Scrivimi su WhatsApp
                        </a>
                    </div>
                </div>
            </main>
        </>
    );
}