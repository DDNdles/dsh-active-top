window.__ModuleLoader__.load({
  id: 'dsh-active-top',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const PLUGIN_ID = 'dsh-active-top';
    const NS = 'dsh-active-top';
    const STORAGE_KEY = 'dsh-active-top.settings.v1';
    const ORDER_STYLE_ID = 'dsh-active-top/order-styles';
    const UI_STYLE_ID = 'dsh-active-top/ui-styles';
    const FLAT_SESSION_ORDER_KEY = '__flat_session_order__';
    const UNGROUPED_KEY = '';
    const DEFAULT_DEBOUNCE_MS = 120;
    const DRAG_COOLDOWN_MS = 800;

    const PRIORITY_MODES = ['runningFirst', 'currentFirst', 'runningOnly'];
    const VALID_PENDING_KINDS = new Set(['approval', 'plan-review', 'question']);

    const DEFAULT_SETTINGS = Object.freeze({
      enabled: true,
      sortWorkspaces: true,
      sortSessions: true,
      priorityMode: 'runningFirst',
      autoExpandActive: true,
      promoteCompleted: false,
      respectPinned: false,
    });

    const UI_CSS = [
      '.dat-settings{display:flex;flex-direction:column;gap:20px;max-width:680px;color:var(--dsw-alias-label-primary,#0f172a);font-size:13px;line-height:1.5;}',
      '.dat-header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding-bottom:14px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(148,163,184,0.22));}',
      '.dat-title{margin:0;font-size:18px;font-weight:600;color:var(--dsw-alias-label-primary,#0f172a);}',
      '.dat-subtitle{margin:4px 0 0;font-size:13px;color:var(--dsw-alias-label-secondary,#64748b);}',
      '.dat-status{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:500;background:var(--dsw-alias-bg-layer-2,rgba(58,123,224,0.09));color:var(--dsw-alias-state-business-primary,#3a7be0);white-space:nowrap;}',
      '.dat-status[data-active="false"]{color:var(--dsw-alias-label-secondary,#64748b);background:var(--dsw-alias-bg-layer-2,rgba(148,163,184,0.14));}',
      '.dat-dot{width:7px;height:7px;border-radius:50%;background:currentColor;}',
      '.dat-card{display:flex;flex-direction:column;border:1px solid var(--dsw-alias-border-l1,rgba(148,163,184,0.22));border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1,transparent);overflow:hidden;}',
      '.dat-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:13px 16px;}',
      '.dat-row + .dat-row{border-top:1px solid var(--dsw-alias-border-l1,rgba(148,163,184,0.16));}',
      '.dat-row[data-disabled="true"]{opacity:0.52;}',
      '.dat-row-copy{display:flex;flex-direction:column;gap:2px;min-width:0;}',
      '.dat-row-label{font-size:13.5px;font-weight:500;color:var(--dsw-alias-label-primary,#0f172a);}',
      '.dat-row-desc{font-size:12px;color:var(--dsw-alias-label-secondary,#64748b);}',
      '.dat-switch{position:relative;flex:none;width:38px;height:22px;border:none;border-radius:999px;padding:2px;background:var(--dsw-alias-border-l2,rgba(148,163,184,0.45));cursor:pointer;transition:background 150ms ease;}',
      '.dat-switch[aria-checked="true"]{background:var(--dsw-alias-state-business-primary,#3a7be0);}',
      '.dat-switch:disabled{cursor:not-allowed;opacity:0.55;}',
      '.dat-switch-knob{display:block;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,0.2);transform:translateX(0);transition:transform 150ms ease;}',
      '.dat-switch[aria-checked="true"] .dat-switch-knob{transform:translateX(16px);}',
      '.dat-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:0 16px 14px;}',
      '@media (max-width:600px){.dat-modes{grid-template-columns:1fr;}}',
      '.dat-mode-btn{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1,rgba(148,163,184,0.26));background:transparent;color:inherit;text-align:left;cursor:pointer;transition:border-color 140ms ease,background 140ms ease;}',
      '.dat-mode-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,rgba(58,123,224,0.06));}',
      '.dat-mode-btn[aria-pressed="true"]{border-color:var(--dsw-alias-state-business-primary,#3a7be0);background:rgba(58,123,224,0.09);}',
      '.dat-mode-btn:disabled{cursor:not-allowed;opacity:0.5;}',
      '.dat-mode-title{font-size:12.5px;font-weight:600;color:var(--dsw-alias-label-primary,#0f172a);}',
      '.dat-mode-desc{font-size:11.5px;line-height:1.4;color:var(--dsw-alias-label-secondary,#64748b);}',
      '.dat-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;}',
      '.dat-actions{display:flex;align-items:center;gap:8px;}',
      '.dat-btn{height:30px;padding:0 12px;border-radius:7px;border:1px solid var(--dsw-alias-border-l1,rgba(148,163,184,0.32));background:transparent;color:var(--dsw-alias-label-primary,#0f172a);font-size:12.5px;font-weight:500;cursor:pointer;}',
      '.dat-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(148,163,184,0.12));}',
      '.dat-btn-primary{border-color:var(--dsw-alias-state-business-primary,#3a7be0);background:var(--dsw-alias-state-business-primary,#3a7be0);color:#fff;}',
      '.dat-btn-primary:hover{opacity:0.92;background:var(--dsw-alias-state-business-primary,#3a7be0);}',
      '.dat-note{font-size:12px;color:var(--dsw-alias-label-tertiary,#94a3b8);}',
    ].join('\n');

    const LOCALES = {
      zh: {
        'settings.nav': '活跃对话置顶',
        'settings.title': '活跃对话与项目自动置顶',
        'settings.subtitle': '自动将当前活跃对话所在的项目及活跃对话本身排到左侧边栏最前，无需手动拖拽。',
        'settings.status.on': '自动排序运行中 · 当前活跃 {count} 项',
        'settings.status.off': '已暂停自动排序',
        'settings.enabled.label': '启用自动置顶',
        'settings.enabled.desc': '实时监听会话运行、待确认交互与当前切换状态，自动调整侧边栏顺序。',
        'settings.sortWorkspaces.label': '活跃项目自动置顶',
        'settings.sortWorkspaces.desc': '将包含活跃对话的项目自动移至左侧边栏最前（兼容分组视图与项目树嵌套视图）。',
        'settings.sortSessions.label': '活跃对话自动置顶',
        'settings.sortSessions.desc': '将活跃对话自动置顶到所属项目内及平铺列表最前，兼容「按更新时间」与「手动排序」模式。',
        'settings.priority.label': '置顶优先级策略',
        'settings.priority.desc': '同时存在运行中对话与当前打开对话时的排序顺序。',
        'settings.priority.runningFirst.label': '运行中优先',
        'settings.priority.runningFirst.desc': '正在运行/待交互对话最前，其次为当前打开的对话',
        'settings.priority.currentFirst.label': '当前对话优先',
        'settings.priority.currentFirst.desc': '当前打开的对话始终第一，其次为后台运行中对话',
        'settings.priority.runningOnly.label': '仅运行中置顶',
        'settings.priority.runningOnly.desc': '仅将运行中或待交互对话置顶，点击闲置对话不移动顺序',
        'settings.autoExpand.label': '自动展开活跃项目',
        'settings.autoExpand.desc': '若活跃对话所在项目处于折叠状态，首次激活时自动展开一次（再次手动折叠后不再打扰）。',
        'settings.promoteCompleted.label': '未读完成对话靠前',
        'settings.promoteCompleted.desc': '将后台刚完成且带绿点提醒的未读对话也排到常规闲置对话之前。',
        'settings.respectPinned.label': '保留手动置顶优先',
        'settings.respectPinned.desc': '开启后，手动 Pin 的对话保持在活跃对话之前；关闭则活跃对话始终位于最前。',
        'settings.action.sortNow': '立即整理',
        'settings.action.reset': '恢复默认',
        'settings.footer.tip': '拖拽侧边栏项目或对话期间会自动暂停重排，不干扰手动调整。',
      },
      en: {
        'settings.nav': 'Active Top',
        'settings.title': 'Auto-Float Active Projects & Conversations',
        'settings.subtitle': 'Automatically move projects with active conversations and active conversations themselves to the top of the left sidebar.',
        'settings.status.on': 'Auto-sorting · {count} active',
        'settings.status.off': 'Auto-sorting paused',
        'settings.enabled.label': 'Enable auto-float',
        'settings.enabled.desc': 'Continuously react to running sessions, pending interactions, and active focus to keep active items at the top.',
        'settings.sortWorkspaces.label': 'Float active projects',
        'settings.sortWorkspaces.desc': 'Move projects containing active conversations to the top of the sidebar (supports both grouped and nested tree views).',
        'settings.sortSessions.label': 'Float active conversations',
        'settings.sortSessions.desc': 'Keep active conversations at the top inside each project and in the flat list across both Updated and Manual sort modes.',
        'settings.priority.label': 'Priority strategy',
        'settings.priority.desc': 'Choose ordering when both background running sessions and a focused session exist.',
        'settings.priority.runningFirst.label': 'Running first',
        'settings.priority.runningFirst.desc': 'Running & awaiting-input chats first, followed by the currently open chat',
        'settings.priority.currentFirst.label': 'Current first',
        'settings.priority.currentFirst.desc': 'Currently open chat always #1, followed by running chats',
        'settings.priority.runningOnly.label': 'Running only',
        'settings.priority.runningOnly.desc': 'Float only running or awaiting-input chats; clicking idle chats keeps order',
        'settings.autoExpand.label': 'Auto-expand active project',
        'settings.autoExpand.desc': 'Expand a collapsed project once when an active conversation appears inside it without fighting manual collapse.',
        'settings.promoteCompleted.label': 'Promote unread completions',
        'settings.promoteCompleted.desc': 'Place newly finished sessions with an unread green dot ahead of idle history.',
        'settings.respectPinned.label': 'Keep pinned chats above active',
        'settings.respectPinned.desc': 'When enabled, manually pinned sessions stay above active sessions; when off, active sessions take the very top.',
        'settings.action.sortNow': 'Sort now',
        'settings.action.reset': 'Reset defaults',
        'settings.footer.tip': 'Auto-sorting pauses automatically while dragging projects or conversations in the sidebar.',
      },
      ja: {
        'settings.nav': 'アクティブ上位表示',
        'settings.title': 'アクティブなプロジェクトと会話を自動上位表示',
        'settings.subtitle': '現在アクティブな会話を含むプロジェクトと会話自体を、左サイドバーの先頭へ自動的に並べ替えます。',
        'settings.status.on': '自動並べ替え中 · アクティブ {count} 件',
        'settings.status.off': '自動並べ替え停止中',
        'settings.enabled.label': '自動上位表示を有効にする',
        'settings.enabled.desc': '実行中・入力待ち・現在の選択状態を監視し、サイドバー順序を自動で保ちます。',
        'settings.sortWorkspaces.label': 'アクティブなプロジェクトを最上位へ',
        'settings.sortWorkspaces.desc': 'アクティブな会話を含むプロジェクトを自動でサイドバー先頭へ移動します。',
        'settings.sortSessions.label': 'アクティブな会話を最上位へ',
        'settings.sortSessions.desc': '各プロジェクト内およびフラット一覧で、アクティブな会話を先頭に配置します。',
        'settings.priority.label': '優先順位ポリシー',
        'settings.priority.desc': '実行中の会話と選択中の会話が同時にある場合の並び順を選択します。',
        'settings.priority.runningFirst.label': '実行中を優先',
        'settings.priority.runningFirst.desc': '実行中・応答待ちを最上位、次に現在開いている会話',
        'settings.priority.currentFirst.label': '現在の会話を優先',
        'settings.priority.currentFirst.desc': '現在開いている会話を常に最上位、次に実行中の会話',
        'settings.priority.runningOnly.label': '実行中のみ上位表示',
        'settings.priority.runningOnly.desc': '実行中・応答待ちのみ移動し、待機中クリックでは動かさない',
        'settings.autoExpand.label': 'アクティブなプロジェクトを自動展開',
        'settings.autoExpand.desc': '折りたたまれたプロジェクトにアクティブな会話が現れた際、一度だけ自動で展開します。',
        'settings.promoteCompleted.label': '未読の完了会話も上位へ',
        'settings.promoteCompleted.desc': 'バックグラウンドで完了した未読通知付きの会話も待機履歴より前に配置します。',
        'settings.respectPinned.label': 'ピン留め会話を優先維持',
        'settings.respectPinned.desc': '有効時は手動ピン留め会話をアクティブ会話より上に保ちます。',
        'settings.action.sortNow': '今すぐ並べ替え',
        'settings.action.reset': '既定に戻す',
        'settings.footer.tip': 'サイドバーでドラッグ中は自動並べ替えが一時停止されます。',
      },
      de: {
        'settings.nav': 'Aktive ganz oben',
        'settings.title': 'Aktive Projekte & Chats automatisch nach oben',
        'settings.subtitle': 'Verschiebt Projekte mit aktiven Unterhaltungen sowie aktive Chats automatisch an den Anfang der linken Seitenleiste.',
        'settings.status.on': 'Automatische Sortierung aktiv · {count} aktiv',
        'settings.status.off': 'Automatische Sortierung pausiert',
        'settings.enabled.label': 'Automatisches Anheben aktivieren',
        'settings.enabled.desc': 'Reagiert laufend auf aktive Läufe, ausstehende Eingaben und die geöffnete Sitzung.',
        'settings.sortWorkspaces.label': 'Aktive Projekte nach oben',
        'settings.sortWorkspaces.desc': 'Sortiert Projekte mit aktiven Sitzungen automatisch an den Anfang der Seitenleiste.',
        'settings.sortSessions.label': 'Aktive Chats nach oben',
        'settings.sortSessions.desc': 'Hält aktive Unterhaltungen im jeweiligen Projekt und in der flachen Liste ganz oben.',
        'settings.priority.label': 'Prioritätsmodus',
        'settings.priority.desc': 'Reihenfolge, wenn laufende Chats und ein geöffneter Chat gleichzeitig vorhanden sind.',
        'settings.priority.runningFirst.label': 'Laufende zuerst',
        'settings.priority.runningFirst.desc': 'Laufende & wartende Chats zuerst, danach der aktuelle Chat',
        'settings.priority.currentFirst.label': 'Aktueller Chat zuerst',
        'settings.priority.currentFirst.desc': 'Aktueller Chat immer an Position 1, danach laufende Chats',
        'settings.priority.runningOnly.label': 'Nur laufende',
        'settings.priority.runningOnly.desc': 'Nur laufende/wartende Chats anheben; ruhende Chats bleiben stabil',
        'settings.autoExpand.label': 'Aktives Projekt automatisch aufklappen',
        'settings.autoExpand.desc': 'Klappt eingeklappte Projekte einmalig auf, sobald darin ein Chat aktiv wird.',
        'settings.promoteCompleted.label': 'Ungelesene Abschlüsse vorziehen',
        'settings.promoteCompleted.desc': 'Zeigt kürzlich abgeschlossene Sitzungen mit grünem Punkt vor ruhenden Chats.',
        'settings.respectPinned.label': 'Angeheftete Chats oben belassen',
        'settings.respectPinned.desc': 'Behält manuell angeheftete Chats über aktiven Sitzungen.',
        'settings.action.sortNow': 'Jetzt sortieren',
        'settings.action.reset': 'Zurücksetzen',
        'settings.footer.tip': 'Während Drag-and-Drop in der Seitenleiste wird die automatische Sortierung pausiert.',
      },
      es: {
        'settings.nav': 'Activos primero',
        'settings.title': 'Subir automáticamente proyectos y chats activos',
        'settings.subtitle': 'Coloca automáticamente al inicio de la barra lateral los proyectos con conversaciones activas y los propios chats activos.',
        'settings.status.on': 'Orden automático activo · {count} activos',
        'settings.status.off': 'Orden automático en pausa',
        'settings.enabled.label': 'Activar orden automático',
        'settings.enabled.desc': 'Reacciona en tiempo real a sesiones en ejecución, aprobaciones pendientes y foco actual.',
        'settings.sortWorkspaces.label': 'Subir proyectos activos',
        'settings.sortWorkspaces.desc': 'Mueve al inicio los proyectos que contienen conversaciones activas.',
        'settings.sortSessions.label': 'Subir conversaciones activas',
        'settings.sortSessions.desc': 'Mantiene las conversaciones activas al principio de cada proyecto y de la lista plana.',
        'settings.priority.label': 'Estrategia de prioridad',
        'settings.priority.desc': 'Define el orden cuando conviven sesiones en ejecución y una sesión abierta.',
        'settings.priority.runningFirst.label': 'En ejecución primero',
        'settings.priority.runningFirst.desc': 'Chats activos o esperando respuesta primero, luego el chat actual',
        'settings.priority.currentFirst.label': 'Actual primero',
        'settings.priority.currentFirst.desc': 'El chat abierto siempre primero, seguido por los chats en ejecución',
        'settings.priority.runningOnly.label': 'Solo en ejecución',
        'settings.priority.runningOnly.desc': 'Solo sube chats activos o pendientes; los inactivos no se mueven',
        'settings.autoExpand.label': 'Expandir proyecto activo',
        'settings.autoExpand.desc': 'Expande una vez un proyecto contraído cuando se activa una conversación en él.',
        'settings.promoteCompleted.label': 'Priorizar finalizados sin leer',
        'settings.promoteCompleted.desc': 'Coloca las conversaciones terminadas con punto verde antes del historial inactivo.',
        'settings.respectPinned.label': 'Mantener fijados arriba',
        'settings.respectPinned.desc': 'Mantiene los chats fijados manualmente por encima de los chats activos.',
        'settings.action.sortNow': 'Ordenar ahora',
        'settings.action.reset': 'Restablecer',
        'settings.footer.tip': 'El orden automático se pausa al arrastrar elementos en la barra lateral.',
      },
      fr: {
        'settings.nav': 'Actifs en tête',
        'settings.title': 'Remonter automatiquement projets et discussions actifs',
        'settings.subtitle': 'Place automatiquement en haut de la barre latérale les projets contenant des discussions actives ainsi que ces discussions.',
        'settings.status.on': 'Tri automatique actif · {count} actif(s)',
        'settings.status.off': 'Tri automatique en pause',
        'settings.enabled.label': 'Activer le tri automatique',
        'settings.enabled.desc': 'Suit en direct les sessions actives, interactions en attente et la session ouverte.',
        'settings.sortWorkspaces.label': 'Remonter les projets actifs',
        'settings.sortWorkspaces.desc': 'Déplace en tête les projets contenant des discussions actives.',
        'settings.sortSessions.label': 'Remonter les discussions actives',
        'settings.sortSessions.desc': 'Garde les discussions actives en haut de chaque projet et de la liste plate.',
        'settings.priority.label': 'Stratégie de priorité',
        'settings.priority.desc': 'Ordre appliqué lorsqu’une discussion tourne et qu’une autre est ouverte.',
        'settings.priority.runningFirst.label': 'En cours d’abord',
        'settings.priority.runningFirst.desc': 'Sessions actives/en attente en tête, puis la session ouverte',
        'settings.priority.currentFirst.label': 'Actuelle d’abord',
        'settings.priority.currentFirst.desc': 'Session ouverte toujours en #1, puis les sessions en cours',
        'settings.priority.runningOnly.label': 'En cours uniquement',
        'settings.priority.runningOnly.desc': 'Ne remonte que les sessions actives ou en attente',
        'settings.autoExpand.label': 'Déplier le projet actif',
        'settings.autoExpand.desc': 'Déplie une fois un projet replié lorsqu’une discussion y devient active.',
        'settings.promoteCompleted.label': 'Remonter les terminées non lues',
        'settings.promoteCompleted.desc': 'Place les discussions terminées avec pastille verte avant l’historique inactif.',
        'settings.respectPinned.label': 'Garder les épinglées au-dessus',
        'settings.respectPinned.desc': 'Laisse les discussions épinglées manuellement au-dessus des actives.',
        'settings.action.sortNow': 'Trier maintenant',
        'settings.action.reset': 'Réinitialiser',
        'settings.footer.tip': 'Le tri automatique se met en pause pendant le glisser-déposer dans la barre latérale.',
      },
      pt: {
        'settings.nav': 'Ativos no topo',
        'settings.title': 'Subir projetos e conversas ativos automaticamente',
        'settings.subtitle': 'Move automaticamente para o topo da barra lateral os projetos com conversas ativas e as próprias conversas ativas.',
        'settings.status.on': 'Ordenação automática ativa · {count} ativo(s)',
        'settings.status.off': 'Ordenação automática pausada',
        'settings.enabled.label': 'Ativar ordenação automática',
        'settings.enabled.desc': 'Monitora sessões em execução, interações pendentes e o foco atual em tempo real.',
        'settings.sortWorkspaces.label': 'Subir projetos ativos',
        'settings.sortWorkspaces.desc': 'Move projetos com conversas ativas para o topo da barra lateral.',
        'settings.sortSessions.label': 'Subir conversas ativas',
        'settings.sortSessions.desc': 'Mantém conversas ativas no topo de cada projeto e da lista plana.',
        'settings.priority.label': 'Estratégia de prioridade',
        'settings.priority.desc': 'Define a ordem quando há conversas rodando e uma conversa aberta.',
        'settings.priority.runningFirst.label': 'Em execução primeiro',
        'settings.priority.runningFirst.desc': 'Chats rodando/aguardando primeiro, depois o chat aberto',
        'settings.priority.currentFirst.label': 'Atual primeiro',
        'settings.priority.currentFirst.desc': 'Chat aberto sempre em #1, seguido pelos chats em execução',
        'settings.priority.runningOnly.label': 'Somente em execução',
        'settings.priority.runningOnly.desc': 'Sobe apenas chats em execução ou aguardando ação',
        'settings.autoExpand.label': 'Expandir projeto ativo',
        'settings.autoExpand.desc': 'Expande uma vez um projeto recolhido quando uma conversa fica ativa.',
        'settings.promoteCompleted.label': 'Promover concluídas não lidas',
        'settings.promoteCompleted.desc': 'Coloca conversas finalizadas com ponto verde acima do histórico inativo.',
        'settings.respectPinned.label': 'Manter fixadas acima',
        'settings.respectPinned.desc': 'Mantém conversas fixadas manualmente acima das conversas ativas.',
        'settings.action.sortNow': 'Ordenar agora',
        'settings.action.reset': 'Restaurar padrão',
        'settings.footer.tip': 'A ordenação pausa automaticamente enquanto você arrasta itens na barra lateral.',
      },
      ru: {
        'settings.nav': 'Активные сверху',
        'settings.title': 'Автоподъём активных проектов и диалогов',
        'settings.subtitle': 'Автоматически поднимает проекты с активными диалогами и сами активные диалоги наверх левой боковой панели.',
        'settings.status.on': 'Автосортировка включена · активных: {count}',
        'settings.status.off': 'Автосортировка приостановлена',
        'settings.enabled.label': 'Включить автоподъём',
        'settings.enabled.desc': 'Отслеживает выполняющиеся сессии, ожидающие действия и текущий открытый диалог.',
        'settings.sortWorkspaces.label': 'Поднимать активные проекты',
        'settings.sortWorkspaces.desc': 'Перемещает проекты с активными диалогами в начало боковой панели.',
        'settings.sortSessions.label': 'Поднимать активные диалоги',
        'settings.sortSessions.desc': 'Держит активные диалоги первыми внутри проекта и в плоском списке.',
        'settings.priority.label': 'Приоритет сортировки',
        'settings.priority.desc': 'Порядок при одновременном наличии фоновых запусков и открытого диалога.',
        'settings.priority.runningFirst.label': 'Сначала запущенные',
        'settings.priority.runningFirst.desc': 'Выполняющиеся и ждущие ответа первыми, затем текущий диалог',
        'settings.priority.currentFirst.label': 'Сначала текущий',
        'settings.priority.currentFirst.desc': 'Текущий диалог всегда #1, затем выполняющиеся диалоги',
        'settings.priority.runningOnly.label': 'Только запущенные',
        'settings.priority.runningOnly.desc': 'Поднимать только выполняющиеся/ждущие; выбор неактивного не меняет порядок',
        'settings.autoExpand.label': 'Раскрывать активный проект',
        'settings.autoExpand.desc': 'Один раз раскрывает свёрнутый проект при активации диалога внутри него.',
        'settings.promoteCompleted.label': 'Поднимать непрочитанные завершённые',
        'settings.promoteCompleted.desc': 'Ставит недавно завершённые диалоги с зелёной точкой выше неактивных.',
        'settings.respectPinned.label': 'Оставлять закреплённые выше',
        'settings.respectPinned.desc': 'Закреплённые вручную диалоги остаются выше активных.',
        'settings.action.sortNow': 'Сортировать сейчас',
        'settings.action.reset': 'Сбросить',
        'settings.footer.tip': 'Автосортировка автоматически ставится на паузу во время перетаскивания.',
      },
    };

    function sanitizeSettings(raw) {
      const src = raw && typeof raw === 'object' ? raw : {};
      const priorityMode = PRIORITY_MODES.includes(src.priorityMode)
        ? src.priorityMode
        : DEFAULT_SETTINGS.priorityMode;
      return {
        enabled: typeof src.enabled === 'boolean' ? src.enabled : DEFAULT_SETTINGS.enabled,
        sortWorkspaces:
          typeof src.sortWorkspaces === 'boolean'
            ? src.sortWorkspaces
            : DEFAULT_SETTINGS.sortWorkspaces,
        sortSessions:
          typeof src.sortSessions === 'boolean'
            ? src.sortSessions
            : DEFAULT_SETTINGS.sortSessions,
        priorityMode,
        autoExpandActive:
          typeof src.autoExpandActive === 'boolean'
            ? src.autoExpandActive
            : DEFAULT_SETTINGS.autoExpandActive,
        promoteCompleted:
          typeof src.promoteCompleted === 'boolean'
            ? src.promoteCompleted
            : DEFAULT_SETTINGS.promoteCompleted,
        respectPinned:
          typeof src.respectPinned === 'boolean'
            ? src.respectPinned
            : DEFAULT_SETTINGS.respectPinned,
      };
    }

    function readSettings(storage) {
      try {
        const raw = storage?.getItem?.(STORAGE_KEY);
        if (!raw) return { ...DEFAULT_SETTINGS };
        return sanitizeSettings(JSON.parse(raw));
      } catch {
        return { ...DEFAULT_SETTINGS };
      }
    }

    function writeSettings(storage, settings) {
      try {
        storage?.setItem?.(STORAGE_KEY, JSON.stringify(sanitizeSettings(settings)));
      } catch {
        // Ignore storage quota / private mode failures.
      }
    }

    function normalizeFolderPath(p) {
      if (typeof p !== 'string' || !p) return '';
      const windows = /^[A-Za-z]:[/\\]/.test(p) || p.startsWith('\\\\');
      return (windows ? p.replaceAll('\\', '/') : p).replace(/\/+$/, '');
    }

    function owningParentFolder(path, parents) {
      const child = normalizeFolderPath(path);
      if (!child) return undefined;
      let owner;
      let length = -1;
      for (const parent of parents) {
        const root = normalizeFolderPath(parent);
        if (root.length > length && child !== root && child.startsWith(`${root}/`)) {
          owner = parent;
          length = root.length;
        }
      }
      return owner;
    }

    function buildWorkspaceParentMap(workspaces) {
      const keysByPath = new Map();
      const paths = [];
      for (const ws of workspaces) {
        if (typeof ws?.path === 'string' && ws.path) {
          keysByPath.set(ws.path, ws.workspaceId);
          paths.push(ws.path);
        }
      }
      const parentMap = new Map();
      for (const ws of workspaces) {
        const parentPath = owningParentFolder(ws?.path, paths);
        parentMap.set(ws.workspaceId, parentPath === undefined ? undefined : keysByPath.get(parentPath));
      }
      return parentMap;
    }

    function getMainSessionId(list) {
      const byId = list?.byId;
      if (!byId || typeof byId !== 'object') return undefined;
      for (const summary of Object.values(byId)) {
        if (summary && (summary.retainedBy?.mainView ?? 0) > 0) {
          return summary.id;
        }
      }
      return undefined;
    }

    function countRunningSubagents(list, sessionId, statuses) {
      const catalog = list?.projectionsBySession?.[sessionId]?.values?.subagentCatalog;
      if (!Array.isArray(catalog) || catalog.length === 0) return 0;
      let count = 0;
      for (const child of catalog) {
        if (!child?.id) continue;
        const status = statuses?.get?.(child.id);
        const childRunning = status?.running ?? list?.byId?.[child.id]?.running;
        if (childRunning === true) count += 1;
      }
      return count;
    }

    function classifySessionActivity(summary, opts) {
      if (!summary || typeof summary.id !== 'string') return null;
      if (summary.origin === 'subagent') return null;
      const archivedSet = opts?.archivedSet;
      if (archivedSet?.has?.(summary.id)) return null;

      const status = opts?.statuses?.get?.(summary.id);
      const pendingKind = status?.pendingInteraction?.kind;
      const pendingInteraction = VALID_PENDING_KINDS.has(pendingKind) ? pendingKind : undefined;
      const running = (status?.running ?? summary.running) === true;
      const runningSubagentCount = countRunningSubagents(opts?.list, summary.id, opts?.statuses);
      const isLive = running || runningSubagentCount > 0 || pendingInteraction !== undefined;
      const isCurrent = summary.id === opts?.mainSessionId;
      const isCompletedUnread = status?.completionUnread === true;
      const settings = opts?.settings ?? DEFAULT_SETTINGS;

      let tier = 0;
      let subTier = 1;
      if (settings.priorityMode === 'currentFirst') {
        if (isCurrent) {
          tier = 1;
          subTier = isLive ? 0 : 1;
        } else if (isLive) {
          tier = 2;
          subTier = pendingInteraction ? 0 : 1;
        } else if (settings.promoteCompleted && isCompletedUnread) {
          tier = 3;
          subTier = 0;
        }
      } else if (settings.priorityMode === 'runningOnly') {
        if (isLive) {
          tier = 1;
          subTier = isCurrent ? 0 : (pendingInteraction ? 1 : 2);
        } else if (settings.promoteCompleted && isCompletedUnread) {
          tier = 2;
          subTier = 0;
        }
      } else {
        // runningFirst (default)
        if (isLive) {
          tier = 1;
          subTier = isCurrent ? 0 : (pendingInteraction ? 1 : 2);
        } else if (isCurrent) {
          tier = 2;
          subTier = 0;
        } else if (settings.promoteCompleted && isCompletedUnread) {
          tier = 3;
          subTier = 0;
        }
      }

      if (tier === 0) return null;

      const observedAt = opts?.observedActiveAt?.get?.(summary.id) ?? 0;
      const updatedAt = typeof summary.updatedAt === 'number' && Number.isFinite(summary.updatedAt)
        ? summary.updatedAt
        : 0;
      const rankTime = Math.max(updatedAt, observedAt);

      return {
        sessionId: summary.id,
        tier,
        subTier,
        rankTime,
        isLive,
        isCurrent,
        isCompletedUnread,
        blank: summary.blank === true,
      };
    }

    function compareRank(a, b) {
      if (a.tier !== b.tier) return a.tier - b.tier;
      if (a.subTier !== b.subTier) return a.subTier - b.subTier;
      if (a.rankTime !== b.rankTime) return b.rankTime - a.rankTime;
      return (a.orderIndex ?? 0) - (b.orderIndex ?? 0);
    }

    function pickBetterRank(current, candidate) {
      if (!current) return candidate;
      if (!candidate) return current;
      return compareRank(candidate, current) < 0 ? candidate : current;
    }

    function computeActiveSessions(list, workspaceSnapshot, statuses, settings, observedActiveAt) {
      const byId = list?.byId ?? {};
      const ids = Array.isArray(list?.ids) ? list.ids : Object.keys(byId);
      const archivedSet = new Set(workspaceSnapshot?.archivedSessionIds ?? []);
      const mainSessionId = getMainSessionId(list);

      const seen = new Set();
      const orderedIds = [];
      for (const id of ids) {
        if (!seen.has(id) && byId[id]) {
          seen.add(id);
          orderedIds.push(id);
        }
      }
      if (mainSessionId && !seen.has(mainSessionId) && byId[mainSessionId]) {
        seen.add(mainSessionId);
        orderedIds.push(mainSessionId);
      }

      const activeMap = new Map();
      const activeList = [];
      for (let i = 0; i < orderedIds.length; i += 1) {
        const id = orderedIds[i];
        const info = classifySessionActivity(byId[id], {
          list,
          statuses,
          archivedSet,
          mainSessionId,
          settings,
          observedActiveAt,
        });
        if (!info) continue;
        const entry = { ...info, orderIndex: i };
        activeMap.set(id, entry);
        activeList.push(entry);
      }
      activeList.sort(compareRank);
      return { activeMap, activeList, mainSessionId, archivedSet };
    }

    function computePromotedWorkspaceOrder(workspaces, activeMap, opts) {
      if (!Array.isArray(workspaces) || workspaces.length <= 1) return [];
      const nestWorkspaces = opts?.nestWorkspaces === true;
      const parentMap = nestWorkspaces ? buildWorkspaceParentMap(workspaces) : new Map();

      const rankByWorkspace = new Map();
      for (let i = 0; i < workspaces.length; i += 1) {
        const ws = workspaces[i];
        if (!ws?.workspaceId || !Array.isArray(ws.sessionIds)) continue;
        let best = null;
        for (const sid of ws.sessionIds) {
          const info = activeMap.get(sid);
          if (!info) continue;
          best = pickBetterRank(best, {
            tier: info.tier,
            subTier: info.subTier,
            rankTime: info.rankTime,
            orderIndex: i,
          });
        }
        if (best) {
          rankByWorkspace.set(ws.workspaceId, {
            ...best,
            workspaceId: ws.workspaceId,
            depth: 0,
          });
        }
      }

      if (nestWorkspaces && rankByWorkspace.size > 0) {
        const depthOf = (wsId) => {
          let depth = 0;
          let cur = parentMap.get(wsId);
          const guard = new Set([wsId]);
          while (cur !== undefined && !guard.has(cur)) {
            guard.add(cur);
            depth += 1;
            cur = parentMap.get(cur);
          }
          return depth;
        };
        const indexById = new Map(workspaces.map((ws, idx) => [ws.workspaceId, idx]));
        const snapshot = [...rankByWorkspace.entries()];
        for (const [wsId, rank] of snapshot) {
          rank.depth = depthOf(wsId);
          let ancestor = parentMap.get(wsId);
          const guard = new Set([wsId]);
          while (ancestor !== undefined && !guard.has(ancestor)) {
            guard.add(ancestor);
            const propagated = {
              workspaceId: ancestor,
              tier: rank.tier,
              subTier: rank.subTier,
              rankTime: rank.rankTime,
              orderIndex: indexById.get(ancestor) ?? 0,
              depth: depthOf(ancestor),
            };
            rankByWorkspace.set(
              ancestor,
              pickBetterRank(rankByWorkspace.get(ancestor), propagated),
            );
            ancestor = parentMap.get(ancestor);
          }
        }
      }

      if (rankByWorkspace.size === 0) return [];
      const promoted = [...rankByWorkspace.values()];
      promoted.sort((a, b) => {
        const cmp = compareRank(a, b);
        if (cmp !== 0) return cmp;
        if ((a.depth ?? 0) !== (b.depth ?? 0)) return (a.depth ?? 0) - (b.depth ?? 0);
        return (a.orderIndex ?? 0) - (b.orderIndex ?? 0);
      });
      return promoted.map((item) => item.workspaceId);
    }

    function planInsertBeforeMoves(currentIds, promotedIds) {
      if (!Array.isArray(currentIds) || currentIds.length <= 1) return [];
      if (!Array.isArray(promotedIds) || promotedIds.length === 0) return [];

      const existingSet = new Set(currentIds);
      const validPromoted = [];
      const seen = new Set();
      for (const id of promotedIds) {
        if (existingSet.has(id) && !seen.has(id)) {
          seen.add(id);
          validPromoted.push(id);
        }
      }
      if (validPromoted.length === 0) return [];

      const sim = [...currentIds];
      const moves = [];
      for (let targetIndex = 0; targetIndex < validPromoted.length; targetIndex += 1) {
        const id = validPromoted[targetIndex];
        if (sim[targetIndex] === id) continue;
        const beforeWorkspaceId = sim[targetIndex];
        if (!beforeWorkspaceId || beforeWorkspaceId === id) continue;
        moves.push({ workspaceId: id, beforeWorkspaceId });
        const fromIndex = sim.indexOf(id);
        if (fromIndex !== -1) sim.splice(fromIndex, 1);
        sim.splice(targetIndex, 0, id);
      }
      return moves;
    }

    function escapeAttrString(value) {
      return String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r|\n/g, '');
    }

    function hasActiveUngroupedSession(list, workspaces, activeMap) {
      if (!activeMap || activeMap.size === 0) return false;
      const accounted = new Set();
      for (const ws of workspaces ?? []) {
        for (const sid of ws?.sessionIds ?? []) accounted.add(sid);
      }
      for (const sid of activeMap.keys()) {
        if (!accounted.has(sid) && list?.byId?.[sid]) return true;
      }
      return false;
    }

    function buildSidebarOrderCss(params) {
      const settings = params?.settings ?? DEFAULT_SETTINGS;
      if (!settings.enabled || !settings.sortSessions || params?.isDragging) return '';

      const activeList = Array.isArray(params?.activeList) ? params.activeList : [];
      if (activeList.length === 0) return '';

      const pinnedIds = Array.isArray(params?.pinnedSessionIds) ? params.pinnedSessionIds : [];
      const archivedSet = params?.archivedSet ?? new Set();
      const blankSessionId = params?.currentBlankId;
      const floatUngrouped = params?.floatUngrouped === true;

      const rules = [
        '[data-sidebar-list-area] [role="tree"] > div:has(> [data-row-key^="workspace:"]),',
        '[data-sidebar-list-area] [role="group"] > div:has(> [data-row-key^="workspace:"]){display:flex;flex-direction:column;gap:2px;}',
        '[data-sidebar-list-area] [role="tree"] > div:has(> [data-row-key^="workspace:"]) > *,',
        '[data-sidebar-list-area] [role="group"] > div:has(> [data-row-key^="workspace:"]) > *{margin-top:0 !important;}',
        '[data-sidebar-list-area] [role="tree"]:has(> [data-row-key^="session:"]){display:flex;flex-direction:column;gap:2px;}',
        '[data-sidebar-list-area] [role="tree"]:has(> [data-row-key^="session:"]) > *{margin-top:0 !important;}',
        '[data-sidebar-list-area] [data-row-key^="workspace:"]{order:-10000 !important;}',
        '[data-sidebar-list-area] [role="tree"] > div:has(> [data-row-key^="workspace:"]) > [role="group"],',
        '[data-sidebar-list-area] [role="group"] > div:has(> [data-row-key^="workspace:"]) > [role="group"]{order:-9000 !important;}',
        '[data-sidebar-list-area] [data-row-key^="overflow:"]{order:10000 !important;}',
      ];

      if (floatUngrouped) {
        rules.push(
          '[data-sidebar-list-area] [role="tree"]:has(> div > [data-row-key="workspace:"]){display:flex;flex-direction:column;gap:4px;}',
          '[data-sidebar-list-area] [role="tree"]:has(> div > [data-row-key="workspace:"]) > div{margin-top:0 !important;}',
          '[data-sidebar-list-area] [role="tree"] > div:has(> [data-row-key="workspace:"]){order:-100 !important;}',
        );
      }

      if (blankSessionId) {
        const key = escapeAttrString(`session:${blankSessionId}`);
        rules.push(`[data-sidebar-list-area] [data-row-key="${key}"]{order:-8500 !important;}`);
      }

      const activeIdSet = new Set();
      const pinnedSet = new Set(pinnedIds.filter((id) => !archivedSet.has(id)));
      const respectPinned = settings.respectPinned === true;

      for (let i = 0; i < activeList.length; i += 1) {
        const item = activeList[i];
        if (!item?.sessionId || item.sessionId === blankSessionId) continue;
        activeIdSet.add(item.sessionId);
        const isPinned = pinnedSet.has(item.sessionId);
        const base = respectPinned ? (isPinned ? -7800 : -6000) : (isPinned ? -7800 : -7500);
        const order = base + i;
        const key = escapeAttrString(`session:${item.sessionId}`);
        rules.push(`[data-sidebar-list-area] [data-row-key="${key}"]{order:${order} !important;}`);
      }

      if (pinnedSet.size > 0) {
        const idlePinnedOrder = respectPinned ? -7000 : -5000;
        let idx = 0;
        for (const pid of pinnedSet) {
          if (activeIdSet.has(pid) || pid === blankSessionId) continue;
          const key = escapeAttrString(`session:${pid}`);
          rules.push(
            `[data-sidebar-list-area] [data-row-key="${key}"]{order:${idlePinnedOrder + idx} !important;}`,
          );
          idx += 1;
        }
      }

      return rules.join('\n');
    }

    function computeManualOrderUpdates(params) {
      const settings = params?.settings ?? DEFAULT_SETTINGS;
      if (!settings.enabled || !settings.sortSessions) return null;
      const viewState = params?.viewState;
      if (!viewState || viewState.orderBy !== 'manual') return null;

      const activeList = Array.isArray(params?.activeList) ? params.activeList : [];
      if (activeList.length === 0) return null;

      const activeOrderIndex = new Map(activeList.map((item, idx) => [item.sessionId, idx]));
      const pinnedSet = new Set(
        (params?.pinnedSessionIds ?? []).filter((id) => !params?.archivedSet?.has?.(id)),
      );
      const currentBlankId = params?.currentBlankId;
      const savedMap = viewState.sessionOrderByAccount ?? {};

      const accounts = new Map();
      const accounted = new Set();
      for (const ws of params?.workspaces ?? []) {
        if (!ws?.workspaceId) continue;
        const memberIds = Array.isArray(ws.sessionIds) ? ws.sessionIds : [];
        for (const sid of memberIds) accounted.add(sid);
        accounts.set(ws.workspaceId, memberIds);
      }

      const listIds = Array.isArray(params?.list?.ids) ? params.list.ids : [];
      const byId = params?.list?.byId ?? {};
      const ungroupedIds = listIds.filter((id) => byId[id] && !accounted.has(id));
      accounts.set(UNGROUPED_KEY, ungroupedIds);

      const flatIds = listIds.filter((id) => {
        const s = byId[id];
        return s && s.origin !== 'subagent' && (!s.blank || id === currentBlankId);
      });
      accounts.set(FLAT_SESSION_ORDER_KEY, flatIds);

      const changed = {};
      let changeCount = 0;

      for (const [accountKey, memberIds] of accounts.entries()) {
        const saved = Array.isArray(savedMap[accountKey]) ? savedMap[accountKey] : [];
        const memberSet = new Set(memberIds);
        const base = [];
        const seen = new Set();
        for (const id of saved) {
          if (memberSet.has(id) && !seen.has(id)) {
            seen.add(id);
            base.push(id);
          }
        }
        for (const id of memberIds) {
          if (!seen.has(id)) {
            seen.add(id);
            base.push(id);
          }
        }

        const activeInAccount = base
          .filter((id) => activeOrderIndex.has(id) && id !== currentBlankId)
          .sort((a, b) => activeOrderIndex.get(a) - activeOrderIndex.get(b));
        if (activeInAccount.length === 0) continue;

        const activeSet = new Set(activeInAccount);
        const blanks = base.filter((id) => id === currentBlankId);
        const pinnedActive = activeInAccount.filter((id) => pinnedSet.has(id));
        const unpinnedActive = activeInAccount.filter((id) => !pinnedSet.has(id));
        const pinnedIdle = base.filter((id) => !activeSet.has(id) && id !== currentBlankId && pinnedSet.has(id));
        const rest = base.filter((id) => !activeSet.has(id) && id !== currentBlankId && !pinnedSet.has(id));

        const next = settings.respectPinned
          ? [...blanks, ...pinnedActive, ...pinnedIdle, ...unpinnedActive, ...rest]
          : [...blanks, ...pinnedActive, ...unpinnedActive, ...pinnedIdle, ...rest];

        const same =
          next.length === saved.length && next.every((id, index) => id === saved[index]);
        if (!same) {
          changed[accountKey] = next;
          changeCount += 1;
        }
      }

      return changeCount > 0 ? changed : null;
    }

    function getWorkspaceViewStore(ctx) {
      try {
        const entries = ctx?.slots?.entriesOfSlot?.('sidebar.workspaces');
        if (!Array.isArray(entries) || entries.length === 0) return undefined;
        const storeDecl = entries[0]?.options?.store;
        if (!storeDecl || typeof storeDecl.create !== 'function') return undefined;
        return storeDecl.create();
      } catch {
        return undefined;
      }
    }

    function ensureStyleTag(doc, id, cssText) {
      if (!doc?.head) return;
      let el = doc.getElementById(id);
      if (!cssText) {
        if (el && el.parentNode) el.parentNode.removeChild(el);
        return;
      }
      if (!el) {
        el = doc.createElement('style');
        el.id = id;
        doc.head.appendChild(el);
      }
      if (el.textContent !== cssText) {
        el.textContent = cssText;
      }
    }

    function removeStyleTag(doc, id) {
      const el = doc?.getElementById?.(id);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }

    function ActiveTopIcon(props) {
      const size = props?.size ?? 16;
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('path', { d: 'M12 19V5' }),
        h('path', { d: 'M6 11l6-6 6 6' }),
        h('path', { d: 'M4 19h4' }),
        h('path', { d: 'M16 19h4' }),
      );
    }

    function createTranslator(ctx) {
      if (ctx?.locale && typeof ctx.locale.bind === 'function') {
        return ctx.locale.bind(NS);
      }
      return (key, params) => {
        const template = LOCALES.en[key] ?? key;
        if (!params) return template;
        return template.replace(/\{(\w+)\}/g, (_, k) =>
          params[k] === undefined ? `{${k}}` : String(params[k]),
        );
      };
    }

    function createController(ctx, options) {
      const storage =
        options?.storage ??
        (typeof globalThis !== 'undefined' && globalThis.localStorage
          ? globalThis.localStorage
          : null);
      const doc =
        options?.document ??
        (typeof document !== 'undefined' ? document : null);
      const debounceMs =
        typeof options?.debounceMs === 'number' ? options.debounceMs : DEFAULT_DEBOUNCE_MS;
      const dragCooldownMs =
        typeof options?.dragCooldownMs === 'number' ? options.dragCooldownMs : DRAG_COOLDOWN_MS;
      const nowFn = typeof options?.now === 'function' ? options.now : () => Date.now();

      let settings = readSettings(storage);
      let disposed = false;
      let isDragging = false;
      let dragCooldownUntil = 0;
      let debounceTimer = null;
      let dragTimer = null;
      let workspaceMoving = false;
      let pendingReconcile = false;
      let activeCount = 0;
      let lastPromotedWorkspaces = [];
      let lastPromotedSessions = [];

      const observedActiveAt = new Map();
      const prevLiveIds = new Set();
      let prevMainSessionId;
      const autoExpandedSignature = new Map();
      const uiListeners = new Set();

      const notifyUi = () => {
        for (const fn of uiListeners) {
          try {
            fn();
          } catch {
            // Isolate UI subscriber errors.
          }
        }
      };

      const canReorderWorkspace = (workspaceId) => {
        try {
          const access = ctx?.remoteAccess?.source?.('workspace', workspaceId, 'workspace/insertBefore');
          if (access && typeof access.getSnapshot === 'function') {
            return access.getSnapshot() !== false;
          }
        } catch {
          // If remoteAccess is absent, assume permitted.
        }
        return true;
      };

      const getStatuses = () => {
        try {
          return ctx?.uiSession?.sessionStatus?.getSnapshot?.() ?? new Map();
        } catch {
          return new Map();
        }
      };

      const updateObservedActivity = (list, statuses) => {
        const now = nowFn();
        const byId = list?.byId ?? {};
        const mainId = getMainSessionId(list);
        if (mainId && mainId !== prevMainSessionId) {
          observedActiveAt.set(mainId, now);
          prevMainSessionId = mainId;
        }
        const currentLive = new Set();
        for (const summary of Object.values(byId)) {
          if (!summary?.id || summary.origin === 'subagent') continue;
          const status = statuses?.get?.(summary.id);
          const pending = VALID_PENDING_KINDS.has(status?.pendingInteraction?.kind);
          const running = (status?.running ?? summary.running) === true;
          const subagents = countRunningSubagents(list, summary.id, statuses) > 0;
          if (running || subagents || pending) {
            currentLive.add(summary.id);
            if (!prevLiveIds.has(summary.id)) {
              observedActiveAt.set(summary.id, now);
            }
          }
        }
        prevLiveIds.clear();
        for (const id of currentLive) prevLiveIds.add(id);

        // Trim stale entries for deleted sessions.
        if (observedActiveAt.size > 200) {
          for (const key of observedActiveAt.keys()) {
            if (!byId[key]) observedActiveAt.delete(key);
          }
        }
      };

      const maybeAutoExpand = (workspaces, activeMap, viewStore) => {
        if (!settings.enabled || !settings.autoExpandActive || !viewStore?.actions?.setGroupExpanded) {
          return;
        }
        const viewState = viewStore.getSnapshot?.();
        if (!viewState || viewState.groupBy === 'flat') return;
        const expansion = viewState.groupExpansion ?? {};
        const nestWorkspaces = viewState.groupBy === 'workspace-tree';
        const parentMap = nestWorkspaces ? buildWorkspaceParentMap(workspaces) : new Map();

        for (const ws of workspaces) {
          const activeIds = (ws.sessionIds ?? []).filter((id) => activeMap.has(id));
          if (activeIds.length === 0) {
            autoExpandedSignature.delete(ws.workspaceId);
            continue;
          }
          const sig = activeIds.sort().join(',');
          if (autoExpandedSignature.get(ws.workspaceId) === sig) continue;
          autoExpandedSignature.set(ws.workspaceId, sig);

          if (expansion[ws.workspaceId] === false) {
            viewStore.actions.setGroupExpanded(ws.workspaceId, true);
          }
          if (nestWorkspaces) {
            let ancestor = parentMap.get(ws.workspaceId);
            const guard = new Set([ws.workspaceId]);
            while (ancestor !== undefined && !guard.has(ancestor)) {
              guard.add(ancestor);
              if (expansion[ancestor] === false) {
                viewStore.actions.setGroupExpanded(ancestor, true);
              }
              ancestor = parentMap.get(ancestor);
            }
          }
        }
      };

      const reconcileNow = async () => {
        if (disposed) return;

        if (!settings.enabled) {
          activeCount = 0;
          lastPromotedWorkspaces = [];
          lastPromotedSessions = [];
          ensureStyleTag(doc, ORDER_STYLE_ID, '');
          notifyUi();
          return;
        }

        const sessionList = ctx?.sessions?.list?.getSnapshot?.();
        const workspaceSnap = ctx?.workspaces?.list?.getSnapshot?.();
        if (!sessionList || !workspaceSnap) return;

        const statuses = getStatuses();
        updateObservedActivity(sessionList, statuses);

        const { activeMap, activeList, mainSessionId, archivedSet } = computeActiveSessions(
          sessionList,
          workspaceSnap,
          statuses,
          settings,
          observedActiveAt,
        );

        const nextActiveCount = activeList.length;
        const nextSessions = activeList.map((item) => item.sessionId);

        const currentBlankId =
          mainSessionId && sessionList.byId?.[mainSessionId]?.blank === true
            ? mainSessionId
            : undefined;

        const workspaces = Array.isArray(workspaceSnap.items) ? workspaceSnap.items : [];
        const viewStore = getWorkspaceViewStore(ctx);
        const viewState = viewStore?.getSnapshot?.();
        const nestWorkspaces = viewState?.groupBy === 'workspace-tree';

        // 1. Update session ordering CSS (immediate visual promotion in both Updated & Manual modes).
        const floatUngrouped =
          settings.sortWorkspaces && hasActiveUngroupedSession(sessionList, workspaces, activeMap);
        const css = buildSidebarOrderCss({
          settings,
          activeList,
          pinnedSessionIds: workspaceSnap.pinnedSessionIds,
          archivedSet,
          currentBlankId,
          floatUngrouped,
          isDragging,
        });
        ensureStyleTag(doc, ORDER_STYLE_ID, css);

        // 2. Sync manual-mode session order natively into DSH's view store when active.
        const ready =
          sessionList.phase === 'ready' &&
          workspaceSnap.phase === 'ready' &&
          workspaceSnap.state !== 'loading';

        if (ready && !isDragging && nowFn() >= dragCooldownUntil) {
          const manualUpdates = computeManualOrderUpdates({
            settings,
            viewState,
            workspaces,
            list: sessionList,
            activeList,
            pinnedSessionIds: workspaceSnap.pinnedSessionIds,
            archivedSet,
            currentBlankId,
          });
          if (manualUpdates && typeof viewStore?.actions?.syncSessionOrders === 'function') {
            try {
              viewStore.actions.syncSessionOrders(manualUpdates);
            } catch {
              // Ignore transient store race during reload.
            }
          }

          // 3. Auto-expand collapsed workspace once per active-session change.
          maybeAutoExpand(workspaces, activeMap, viewStore);
        }

        // 4. Native Host-backed workspace promotion via ctx.workspaces.insertBefore.
        const promotedWorkspaces = settings.sortWorkspaces
          ? computePromotedWorkspaceOrder(workspaces, activeMap, { nestWorkspaces })
          : [];

        const stateChanged =
          activeCount !== nextActiveCount ||
          lastPromotedSessions.join(',') !== nextSessions.join(',') ||
          lastPromotedWorkspaces.join(',') !== promotedWorkspaces.join(',');
        activeCount = nextActiveCount;
        lastPromotedSessions = nextSessions;
        lastPromotedWorkspaces = promotedWorkspaces;
        if (stateChanged) notifyUi();

        if (
          !ready ||
          !settings.sortWorkspaces ||
          isDragging ||
          nowFn() < dragCooldownUntil ||
          promotedWorkspaces.length === 0 ||
          typeof ctx?.workspaces?.insertBefore !== 'function'
        ) {
          return;
        }

        const currentWsIds = workspaces.map((ws) => ws.workspaceId);
        const moves = planInsertBeforeMoves(currentWsIds, promotedWorkspaces).filter((move) =>
          canReorderWorkspace(move.workspaceId),
        );
        if (moves.length === 0) return;

        if (workspaceMoving) {
          pendingReconcile = true;
          return;
        }

        workspaceMoving = true;
        try {
          for (const move of moves) {
            if (disposed || isDragging || !settings.enabled || !settings.sortWorkspaces) break;
            await ctx.workspaces.insertBefore(move.workspaceId, move.beforeWorkspaceId);
          }
        } catch (error) {
          if (typeof console !== 'undefined' && typeof console.warn === 'function') {
            console.warn('[dsh-active-top] workspace reorder skipped:', error);
          }
        } finally {
          workspaceMoving = false;
          if (pendingReconcile && !disposed) {
            pendingReconcile = false;
            scheduleReconcile();
          }
        }
      };

      const scheduleReconcile = (immediate = false) => {
        if (disposed) return;
        if (debounceTimer !== null) {
          clearTimeout(debounceTimer);
          debounceTimer = null;
        }
        if (immediate || debounceMs <= 0) {
          void reconcileNow();
          return;
        }
        debounceTimer = setTimeout(() => {
          debounceTimer = null;
          void reconcileNow();
        }, debounceMs);
      };

      const handleDragStart = (event) => {
        const target = event?.target;
        if (target && typeof target.closest === 'function' && !target.closest('[data-sidebar-list-area]')) {
          return;
        }
        isDragging = true;
        ensureStyleTag(doc, ORDER_STYLE_ID, '');
      };

      const handleDragEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        dragCooldownUntil = nowFn() + dragCooldownMs;
        if (dragTimer !== null) clearTimeout(dragTimer);
        dragTimer = setTimeout(() => {
          dragTimer = null;
          scheduleReconcile(true);
        }, dragCooldownMs + 20);
      };

      const updateSettings = (patch) => {
        const next = sanitizeSettings({ ...settings, ...(patch ?? {}) });
        settings = next;
        writeSettings(storage, next);
        notifyUi();
        scheduleReconcile(true);
        return settings;
      };

      const resetSettings = () => updateSettings(DEFAULT_SETTINGS);

      const getState = () => ({
        settings: { ...settings },
        activeCount,
        promotedWorkspaces: [...lastPromotedWorkspaces],
        promotedSessions: [...lastPromotedSessions],
        isDragging,
      });

      const subscribeUi = (listener) => {
        uiListeners.add(listener);
        return () => {
          uiListeners.delete(listener);
        };
      };

      const dispose = () => {
        disposed = true;
        if (debounceTimer !== null) {
          clearTimeout(debounceTimer);
          debounceTimer = null;
        }
        if (dragTimer !== null) {
          clearTimeout(dragTimer);
          dragTimer = null;
        }
        removeStyleTag(doc, ORDER_STYLE_ID);
        uiListeners.clear();
      };

      return {
        getSettings: () => ({ ...settings }),
        updateSettings,
        resetSettings,
        getState,
        subscribeUi,
        scheduleReconcile,
        reconcileNow,
        handleDragStart,
        handleDragEnd,
        dispose,
      };
    }

    function ActiveTopSettingsSection(props) {
      const controller = props.controller;
      const t = props.t;
      const [snapshot, setSnapshot] = React.useState(() => controller.getState());

      React.useEffect(() => {
        setSnapshot(controller.getState());
        return controller.subscribeUi(() => {
          setSnapshot(controller.getState());
        });
      }, [controller]);

      const { settings, activeCount } = snapshot;

      const renderToggleRow = (key, labelKey, descKey, disabled) =>
        h(
          'div',
          { className: 'dat-row', 'data-disabled': disabled ? 'true' : 'false' },
          h(
            'div',
            { className: 'dat-row-copy' },
            h('span', { className: 'dat-row-label' }, t(labelKey)),
            h('span', { className: 'dat-row-desc' }, t(descKey)),
          ),
          h(
            'button',
            {
              type: 'button',
              role: 'switch',
              className: 'dat-switch',
              'aria-checked': settings[key] ? 'true' : 'false',
              'aria-label': t(labelKey),
              disabled,
              onClick: () => controller.updateSettings({ [key]: !settings[key] }),
            },
            h('span', { className: 'dat-switch-knob', 'aria-hidden': 'true' }),
          ),
        );

      return h(
        'div',
        { className: 'dat-settings' },
        h(
          'div',
          { className: 'dat-header' },
          h(
            'div',
            null,
            h('h2', { className: 'dat-title' }, t('settings.title')),
            h('p', { className: 'dat-subtitle' }, t('settings.subtitle')),
          ),
          h(
            'span',
            { className: 'dat-status', 'data-active': settings.enabled ? 'true' : 'false' },
            h('span', { className: 'dat-dot', 'aria-hidden': 'true' }),
            settings.enabled
              ? t('settings.status.on', { count: activeCount })
              : t('settings.status.off'),
          ),
        ),
        h(
          'div',
          { className: 'dat-card' },
          renderToggleRow('enabled', 'settings.enabled.label', 'settings.enabled.desc', false),
          renderToggleRow(
            'sortWorkspaces',
            'settings.sortWorkspaces.label',
            'settings.sortWorkspaces.desc',
            !settings.enabled,
          ),
          renderToggleRow(
            'sortSessions',
            'settings.sortSessions.label',
            'settings.sortSessions.desc',
            !settings.enabled,
          ),
        ),
        h(
          'div',
          { className: 'dat-card' },
          h(
            'div',
            { className: 'dat-row', 'data-disabled': !settings.enabled ? 'true' : 'false' },
            h(
              'div',
              { className: 'dat-row-copy' },
              h('span', { className: 'dat-row-label' }, t('settings.priority.label')),
              h('span', { className: 'dat-row-desc' }, t('settings.priority.desc')),
            ),
          ),
          h(
            'div',
            { className: 'dat-modes' },
            ...PRIORITY_MODES.map((mode) =>
              h(
                'button',
                {
                  key: mode,
                  type: 'button',
                  className: 'dat-mode-btn',
                  'aria-pressed': settings.priorityMode === mode ? 'true' : 'false',
                  disabled: !settings.enabled,
                  onClick: () => controller.updateSettings({ priorityMode: mode }),
                },
                h('span', { className: 'dat-mode-title' }, t(`settings.priority.${mode}.label`)),
                h('span', { className: 'dat-mode-desc' }, t(`settings.priority.${mode}.desc`)),
              ),
            ),
          ),
        ),
        h(
          'div',
          { className: 'dat-card' },
          renderToggleRow(
            'autoExpandActive',
            'settings.autoExpand.label',
            'settings.autoExpand.desc',
            !settings.enabled,
          ),
          renderToggleRow(
            'promoteCompleted',
            'settings.promoteCompleted.label',
            'settings.promoteCompleted.desc',
            !settings.enabled,
          ),
          renderToggleRow(
            'respectPinned',
            'settings.respectPinned.label',
            'settings.respectPinned.desc',
            !settings.enabled || !settings.sortSessions,
          ),
        ),
        h(
          'div',
          { className: 'dat-footer' },
          h('span', { className: 'dat-note' }, t('settings.footer.tip')),
          h(
            'div',
            { className: 'dat-actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'dat-btn',
                onClick: () => controller.resetSettings(),
              },
              t('settings.action.reset'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dat-btn dat-btn-primary',
                onClick: () => {
                  void controller.reconcileNow();
                },
              },
              t('settings.action.sortNow'),
            ),
          ),
        ),
      );
    }

    const inject = ['sessions', 'workspaces', 'slots', 'locale'];

    function apply(ctx) {
      if (ctx?.locale && typeof ctx.locale.register === 'function') {
        ctx.effect(() => ctx.locale.register(NS, LOCALES), 'dsh-active-top: locales');
      }
      const t = createTranslator(ctx);
      const controller = createController(ctx);

      ctx.effect(() => {
        if (typeof document !== 'undefined') {
          ensureStyleTag(document, UI_STYLE_ID, UI_CSS);
          document.addEventListener('dragstart', controller.handleDragStart, true);
          document.addEventListener('dragend', controller.handleDragEnd, true);
          document.addEventListener('drop', controller.handleDragEnd, true);
        }
        return () => {
          if (typeof document !== 'undefined') {
            document.removeEventListener('dragstart', controller.handleDragStart, true);
            document.removeEventListener('dragend', controller.handleDragEnd, true);
            document.removeEventListener('drop', controller.handleDragEnd, true);
            removeStyleTag(document, UI_STYLE_ID);
          }
          controller.dispose();
        };
      }, 'dsh-active-top: lifecycle');

      ctx.effect(() => {
        const unsubs = [];
        let trackedViewStore;
        let unsubViewStore;
        const bindViewStore = () => {
          const nextStore = getWorkspaceViewStore(ctx);
          if (nextStore === trackedViewStore) return;
          if (typeof unsubViewStore === 'function') {
            unsubViewStore();
            unsubViewStore = undefined;
          }
          trackedViewStore = nextStore;
          if (typeof nextStore?.subscribe === 'function') {
            unsubViewStore = nextStore.subscribe(() => controller.scheduleReconcile());
          }
        };
        if (typeof ctx.sessions?.list?.subscribe === 'function') {
          unsubs.push(ctx.sessions.list.subscribe(() => controller.scheduleReconcile()));
        }
        if (typeof ctx.workspaces?.list?.subscribe === 'function') {
          unsubs.push(ctx.workspaces.list.subscribe(() => controller.scheduleReconcile()));
        }
        if (typeof ctx.slots?.subscribe === 'function') {
          unsubs.push(
            ctx.slots.subscribe('sidebar.workspaces', () => {
              bindViewStore();
              controller.scheduleReconcile();
            }),
          );
        }
        bindViewStore();
        controller.scheduleReconcile(true);
        return () => {
          if (typeof unsubViewStore === 'function') unsubViewStore();
          for (const unsub of unsubs) {
            if (typeof unsub === 'function') unsub();
          }
        };
      }, 'dsh-active-top: subscriptions');

      const attachSessionStatus = (scope) => {
        scope.effect(() => {
          if (typeof scope.uiSession?.sessionStatus?.subscribe !== 'function') return undefined;
          const unsub = scope.uiSession.sessionStatus.subscribe(() => controller.scheduleReconcile());
          controller.scheduleReconcile();
          return () => {
            if (typeof unsub === 'function') unsub();
          };
        }, 'dsh-active-top: uiSession status');
      };

      if (typeof ctx.inject === 'function') {
        ctx.inject(['uiSession'], attachSessionStatus);
      } else if (ctx.uiSession) {
        attachSessionStatus(ctx);
      }

      if (typeof ctx.slots?.inject === 'function') {
        ctx.effect(
          () =>
            ctx.slots.inject('settings.section', () =>
              ctx.slots.register(
                {
                  name: 'settings.section',
                  id: PLUGIN_ID,
                  order: 35,
                  label: () => t('settings.nav'),
                  locale: NS,
                  inject: () => ({ controller, t }),
                },
                ActiveTopSettingsSection,
              ),
            ),
          'dsh-active-top: settings section',
        );

        ctx.effect(
          () =>
            ctx.slots.inject('settings.section.icon', () =>
              ctx.slots.register(
                {
                  name: 'settings.section.icon',
                  id: PLUGIN_ID,
                  locale: NS,
                },
                ActiveTopIcon,
              ),
            ),
          'dsh-active-top: settings section icon',
        );
      }

      const bridge = {
        id: PLUGIN_ID,
        getSettings: controller.getSettings,
        updateSettings: controller.updateSettings,
        resetSettings: controller.resetSettings,
        getState: controller.getState,
        reconcileNow: controller.reconcileNow,
      };

      ctx.effect(() => {
        if (typeof globalThis !== 'undefined') {
          globalThis.__DSH_ACTIVE_TOP__ = bridge;
        }
        return () => {
          if (typeof globalThis !== 'undefined' && globalThis.__DSH_ACTIVE_TOP__ === bridge) {
            delete globalThis.__DSH_ACTIVE_TOP__;
          }
        };
      }, 'dsh-active-top: bridge');
    }

    return {
      inject,
      apply,
      PLUGIN_ID,
      STORAGE_KEY,
      DEFAULT_SETTINGS,
      PRIORITY_MODES,
      LOCALES,
      sanitizeSettings,
      normalizeFolderPath,
      owningParentFolder,
      buildWorkspaceParentMap,
      getMainSessionId,
      countRunningSubagents,
      classifySessionActivity,
      computeActiveSessions,
      computePromotedWorkspaceOrder,
      planInsertBeforeMoves,
      buildSidebarOrderCss,
      computeManualOrderUpdates,
      hasActiveUngroupedSession,
      createController,
      ActiveTopSettingsSection,
      ActiveTopIcon,
    };
  },
});
