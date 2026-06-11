import { END, MessagesValue, START, StateGraph, StateSchema, type GraphNode } from '@langchain/langgraph'

const State = new StateSchema({
  messages: MessagesValue
})

const mockllm: GraphNode<typeof State> = (state) => {
  return {
    messages: [{ role: 'ai', content: 'Hello world!' }]
  }
}

const graph = new StateGraph(State).addNode('mockllm', mockllm).addEdge(START, 'mockllm').addEdge('mockllm', END).compile()

await graph.invoke({ messages: [{ role: 'user', content: 'Hello, how are you?' }] })
