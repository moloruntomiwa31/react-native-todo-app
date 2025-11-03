import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("todos").order("desc").collect();
  },
});

export const add = mutation({
  args: { text: v.string() },
  handler: async (ctx, { text }) => {
    const todos = await ctx.db.query("todos").collect();
    const maxOrder = Math.max(0, ...todos.map(t => t.order));
    await ctx.db.insert("todos", { text, completed: false, order: maxOrder + 1 });
  },
});

export const toggle = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, { id }) => {
    const todo = await ctx.db.get(id);
    if (todo) {
      await ctx.db.patch(id, { completed: !todo.completed });
    }
  },
});

export const remove = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
  },
});

export const clearCompleted = mutation({
  handler: async (ctx) => {
    const completed = await ctx.db.query("todos").filter(q => q.eq(q.field("completed"), true)).collect();
    await Promise.all(completed.map(todo => ctx.db.delete(todo._id)));
  },
});

export const reorder = mutation({
  args: { ids: v.array(v.id("todos")) },
  handler: async (ctx, { ids }) => {
    await Promise.all(ids.map((id, index) => ctx.db.patch(id, { order: ids.length - index })));
  },
});
