export async function submitPipeline(nodes, edges) {
  try {
    const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        nodes,
        edges,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to submit pipeline');
    }

    const data = await response.json();

    alert(
      `Pipeline Analysis Result:\n\n` +
        `Nodes: ${data.num_nodes}\n` +
        `Edges: ${data.num_edges}\n` +
        `Is DAG: ${data.is_dag ? 'Yes' : 'No'}`
    );
  } catch (error) {
    console.error(error);
    alert('Error submitting pipeline. Check console.');
  }
}
