import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase, q } from '../lib/supabase.js';
import { saveResult } from '../lib/data.js';
import { notify } from '../lib/api.js';
import { bandFromPercent } from '../lib/grade.js';
import { Async, Empty, Icon, useToast } from '../components/ui.jsx';
import Quiz from '../components/Quiz.jsx';
import AudioScript from '../components/AudioScript.jsx';

export default function Practice() {
  const { id } = useParams();
  const { user, levels, profile, refresh } = useAuth();
  const toast = useToast();
  const [saved, setSaved] = useState(null);
  const state = useAsync(async () => {
    const topic = await q(supabase.from('topics').select('*').eq('id', id).single());
    const exercises = await q(supabase.from('exercises').select('*').eq('topic_id', id).order('position'));
    return { topic, exercises };
  }, [id]);
  useTitle(state.data?.topic.title);

  const finish = async (topic, result) => {
    const kind = topic.section === 'final' ? 'final' : topic.section.startsWith('ielts') ? 'ielts' : 'practice';
    try {
      const r = await saveResult({ userId: user.id, topic, kind, result });
      setSaved(r);
      const { data: after } = await supabase.from('profiles').select('ls_balance').eq('id', user.id).maybeSingle();
      const gained = (after?.ls_balance ?? 0) - (profile?.ls_balance ?? 0);
      if (gained > 0) toast(`+${gained} LS заработано! 🪙`);
      refresh();
      if (r.newlyCompleted) toast(`Тема «${topic.title}» пройдена!`);
      if (kind === 'ielts') notify({ type: 'ielts_done', title: topic.title, percent: bandFromPercent(result.percent) * 10 });
      else if (kind === 'final' && result.percent >= 70) notify({ type: 'final_passed', title: topic.title, percent: result.percent });
      else if (r.newlyCompleted) notify({ type: 'topic_completed', title: topic.title, percent: result.percent });
    } catch (e) { toast(`Не удалось сохранить прогресс: ${e.message}`, 'err'); }
  };

  return (
    <Async state={state} empty={<Empty icon="puzzle" title="Заданий нет" text="В этой теме ещё нет заданий." action={<Link className="btn btn-primary mt" to={`/topic/${id}`}>К теме</Link>} />}>
      {({ topic, exercises }) => {
        const level = levels.find((l) => l.id === topic.level_id);
        if (!exercises.length) return <Empty icon="puzzle" title="Заданий нет" text="В этой теме ещё нет заданий." action={<Link className="btn btn-primary mt" to={`/topic/${id}`}>К теме</Link>} />;
        const ielts = topic.section.startsWith('ielts');
        return (
          <>
            <div className="crumbs" style={{ maxWidth: 760, margin: '0 auto 14px' }}>
              <Link to={ielts ? '/ielts' : `/levels/${level?.slug}`}>{ielts ? 'IELTS' : level?.title}</Link> / <Link to={`/topic/${id}`}>{topic.title}</Link>
            </div>
            <div style={{ maxWidth: 760, margin: '0 auto' }}>{topic.script && <AudioScript script={topic.script} />}</div>
            <Quiz questions={exercises} onFinish={(r) => finish(topic, r)} finishLabel="Показать результат">
              <Link className="btn btn-primary" to={ielts ? '/ielts' : `/levels/${level?.slug}`}>{saved ? 'К списку тем' : 'К теме'}<Icon name="arrow" size={18} /></Link>
            </Quiz>
          </>
        );
      }}
    </Async>
  );
}
