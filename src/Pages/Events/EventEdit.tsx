import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import lodash from 'lodash';
import EventEdit from 'Components/Events/EventCreateUpdate/EventEdit/EventEdit';
import EventEditToolBar from 'Components/Events/EventCreateUpdate/ToolBar/EventEditToolBar';
import { useEventDesc } from 'Hooks/Event/useEventDesc';
import { useEventEdit } from 'Hooks/Event/create-update/useEventEdit';
import { PageHeader } from '@/Components/page-header';
import { PageError, PageLoading } from '@/Components/page-state';

export default function EventEditPage() {
  const { id } = useParams<{ id: string }>();
  const { event, fetchEvent, loading, error, setError } = useEventDesc();
  const {
    newEvent,
    setNewEvent,
    updateEvent,
    loading: savingEvent,
    error: savingEventError,
    validateEvent,
    validationErrors,
  } = useEventEdit(id);

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState<boolean>(false);

  useEffect(() => {
    if (!Number.isInteger(Number(id))) {
      setError('Invalid Event ID');
    }

    fetchEvent(Number(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!event) return;

    setNewEvent({
      ...event,
      icon: undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);

  useEffect(() => {
    if (!event) return;

    const oldEvent = {
      ...event,
      icon: undefined,
    };

    if (lodash.isEqual(oldEvent, newEvent)) {
      setHasUnsavedChanges(false);
    } else {
      setHasUnsavedChanges(true);
    }
  }, [newEvent, event]);

  if (error) {
    return <PageError>{error}</PageError>;
  }

  if (loading) {
    return <PageLoading />;
  }

  if (!event) {
    return <PageError>{'Something went wrong :('}</PageError>;
  }

  return (
    <>
      <PageHeader title="Edit event" description={event.name} />

      <EventEditToolBar
        saveChanges={updateEvent}
        hasUnsavedChanges={hasUnsavedChanges}
        savingEvent={savingEvent}
      />

      <EventEdit
        id={event.id}
        newEvent={newEvent!}
        setNewEvent={setNewEvent}
        savingEvent={savingEvent}
        savingEventError={savingEventError}
        validateEvent={validateEvent}
        validationErrors={validationErrors}
        existingIconUrl={event.icon}
      />
    </>
  );
}
