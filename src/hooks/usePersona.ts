import React, { useState } from "react";

function usePersona({ config, onStart, onExit, onEvent, onComplete }) {
  const [status, setStatus] = useState("");

  const openClient = React.useCallback(
    function openClient() {
      const client = new (window as any).Persona.Client({
        prefill: config.prefill,
        templateId: config.templateId,
        environment: config.environment,
        referenceId: config.referenceId,
        language: config.language,
        onLoad: (_error) => {
          setStatus("opened");
          client.open();
        },
        onStart: () => {
          setStatus("pending");
          if (onStart) {
            onStart();
          }
        },
        onExit: () => {
          setStatus("closed");
          if (onExit) {
            onExit();
          }
        },
        onEvent,
        onComplete: () => {
          setStatus("completed");
          if (onComplete) {
            onComplete();
          }
        },
      });
    },
    [config, onStart, onExit, onComplete, onEvent], // ✅ now correct
  );

  return { openClient, status };
}

export default usePersona;
