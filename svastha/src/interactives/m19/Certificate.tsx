/**
 * 19.4 Certificate: once the final exam is passed, the learner writes their name as it should appear and makes the
 * certificate: the course, the date, a serial made on this device and the seal, with the line that it is not a
 * professional or medical qualification. It downloads as a PNG and prints, landscape, from its own page, where the
 * print dialogue can also save it as a PDF. The name can be changed later; the date stays.
 */
import { useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { CERT_TEXT, EXAM_TITLE } from '@/content/visuals/m19';
import { certificateSerial } from '@/engine/exam';
import { hashString } from '@/engine/random';
import { useL, useNow } from '@/app/hooks';
import { lessonUrl } from '@/app/urls';
import { useProfile } from '@/store/profile';
import { useProgress } from '@/store/progress';
import { Icon } from '@/ui/Icon';
import { CertificateArt, certificatePng } from './CertificateArt';

export const MAX_CERT_NAME = 60;

export default function Certificate() {
  const l = useL();
  const inputId = useId();
  const { today } = useNow();
  const passedAt = useProgress((s) => s.exam?.attempts.find((a) => a.passed)?.at);
  const cert = useProgress((s) => s.certificate);
  const setCertificate = useProgress((s) => s.setCertificate);
  const profileName = useProfile((s) => s.name);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(cert?.name ?? profileName ?? '');
  const [png, setPng] = useState<'idle' | 'making' | 'failed'>('idle');
  const svg = useRef<SVGSVGElement>(null);

  if (!passedAt) {
    return (
      <div className="cert-ix">
        <p className="note-box cert-locked">
          <Icon name="lock" />
          <span>{l(CERT_TEXT.locked)} <Link to={lessonUrl('19.4', 'interactive')}>{l(EXAM_TITLE)}</Link></span>
        </p>
      </div>
    );
  }

  const make = () => {
    const n = name.trim().replace(/\s+/g, ' ').slice(0, MAX_CERT_NAME);
    if (!n) return;
    const issuedAt = cert?.issuedAt ?? today;
    setCertificate({ issuedAt, name: n, serial: certificateSerial(issuedAt, n, hashString(passedAt)) });
    setEditing(false);
  };

  const download = async () => {
    if (!svg.current) return;
    setPng('making');
    try {
      const blob = await certificatePng(svg.current);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'svastha-certificate.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      setPng('idle');
    } catch {
      setPng('failed');
    }
  };

  if (!cert || editing) {
    return (
      <div className="cert-ix">
        <form
          className="cert-form"
          onSubmit={(e) => {
            e.preventDefault();
            make();
          }}
        >
          <label className="food-field" htmlFor={inputId}>
            <span className="label">{l(CERT_TEXT.name)}</span>
          </label>
          <input id={inputId} className="input" type="text" autoComplete="name" maxLength={MAX_CERT_NAME} value={name} onChange={(e) => setName(e.target.value)} />
          <div className="btn-row">
            <button type="submit" className="btn btn-primary" disabled={!name.trim()}>
              <Icon name="ribbon" /> {l(CERT_TEXT.make)}
            </button>
          </div>
        </form>
        <p className="hint">{l(CERT_TEXT.noServer)}</p>
      </div>
    );
  }

  return (
    <div className="cert-ix">
      <p className="cert-ready" role="status"><Icon name="check" /> {l(CERT_TEXT.made)}</p>
      <div className="cert-frame">
        <CertificateArt ref={svg} name={cert.name} issuedAt={cert.issuedAt} serial={cert.serial} />
      </div>
      <div className="btn-row cert-actions">
        <button type="button" className="btn btn-primary" disabled={png === 'making'} onClick={download}>
          <Icon name="download" /> {l(png === 'making' ? CERT_TEXT.making : CERT_TEXT.png)}
        </button>
        <Link className="btn btn-secondary" to="/certificate">
          <Icon name="print" /> {l(CERT_TEXT.open)}
        </Link>
        <button type="button" className="btn btn-quiet" onClick={() => { setName(cert.name); setEditing(true); }}>
          {l(CERT_TEXT.update)}
        </button>
      </div>
      {png === 'failed' && <p className="note-box" role="alert">{l(CERT_TEXT.pngFailed)}</p>}
      <p className="hint">{l(CERT_TEXT.printHint)}</p>
      <p className="hint">{l(CERT_TEXT.noServer)}</p>
    </div>
  );
}
