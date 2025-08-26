import React, { useState } from 'react';
import { EditorState, ContentState } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin, { Separator } from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';
import { convertToRaw, convertFromRaw } from 'draft-js';
import { useEffect } from 'react';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

interface RichTextEditorProps {
  initialContent?: string;
  onSave: (content: string) => void;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ initialContent = '', onSave }) => {
  const [editorState, setEditorState] = useState(
    initialContent
      ? EditorState.createWithContent(convertFromRaw(JSON.parse(initialContent)))
      : EditorState.createEmpty()
  );

  const handleSave = () => {
    const contentState = editorState.getCurrentContent();
    onSave(JSON.stringify(convertToRaw(contentState)));
  };

  return (
    <div className="border p-4 rounded shadow-md">
      <Toolbar>
        {
          // specify your toolbar buttons here
        }
        <Separator />
      </Toolbar>
      <div className="mt-2">
        <Editor
          editorState={editorState}
          onChange={setEditorState}
          plugins={[toolbarPlugin]}
          production-ready="Enter text..."
        />
      </div>
      <button onClick={handleSave} className="mt-4 bg-blue-500 text-white p-2 rounded">
        Save
      </button>
    </div>
  );
};

export default RichTextEditor;